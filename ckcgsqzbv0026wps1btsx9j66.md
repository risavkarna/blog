---
title: "Suggestions from Papa"
seoTitle: "Suggestions from Papa: Angular, RxJS and Local-First State"
seoDescription: "John Papa's tips on RxJS subscriptions and NgRx Data, and when not to follow them. Then a local-first app built from an append-only log and its views."
datePublished: 2020-07-10T22:33:36.840Z
cuid: ckcgsqzbv0026wps1btsx9j66
slug: suggestions-from-papa
cover: https://cdn.hashnode.com/res/hashnode/image/upload/v1594442859835/5zNWancxS.png
tags: rxjs, ngrx, state-management, subscriptions, john-papa

---

Some great tips from John Papa and why you should (not) follow them:

## RxJS Subscriptions

![SubSink: npm install subsink, from John Papa's ng-conf 2019 talk](https://cdn.hashnode.com/uploads/covers/5e12c7f4490269cb3022a50c/576f5079-5431-4f52-abf6-1bca3d1a441a.jpg align="center")

The first one is from a 2019 ng-conf talk where he suggests that one should unsubscribe from all our subscriptions reliably once we are done with them, typically in `ngOnDestroy`.

It would be unfortunate to need to install his proposed / friend's `subsink` library just so you can add all subscriptions to it and then unsubscribe from all of the using a single unsubscribe to the sink. RxJS `Subscription` allows you to do this natively. Here's a code snippet from the [Firebase RxJS guide](https://rxjs-dev.firebaseapp.com/guide/subscription):

```js
import { interval } from 'rxjs';

const observable1 = interval(400);
const observable2 = interval(300);

const subscription = observable1.subscribe(x => console.log('first: ' + x));
const childSubscription = observable2.subscribe(x => console.log('second: ' + x));

subscription.add(childSubscription);

setTimeout(() => {
  // Unsubscribes BOTH subscription and childSubscription
  subscription.unsubscribe();
}, 1000);
```

You can also abstract away this repeated `unsubscribe` in `ngOnDestroy` business as mentioned by Wojciech Trawiński [here](https://medium.com/javascript-everyday/yet-another-way-to-handle-rxjs-subscriptions-1f15554ce3b5):

```ts
import { OnDestroy } from "@angular/core";
import { Subscription, Observable, PartialObserver } from "rxjs";

export abstract class SelfUnsubable implements OnDestroy {
  private subSink = new Subscription();

  ngOnDestroy() {
    this.subSink.unsubscribe();
  }

  protected subscribe<T>(
    observable: Observable<T>,
    observerOrNext?: PartialObserver<T> | ((value: T) => void),
    error?: (error: any) => void,
    complete?: () => void
  ): Subscription {
    return this.subSink.add(
      observable.subscribe(observerOrNext as any, error, complete)
    );
  }

  protected unsubscribe(innerSub: Subscription) {
    this.subSink.remove(innerSub);
    innerSub.unsubscribe();
  }
}
```

Now you have a less error-prone way of managing subscriptions without any external library and just good ol' OOP.

```ts
import { Component, Input, OnInit } from "@angular/core";
import { interval, Subscription } from "rxjs";
import { SelfUnsubable } from "./selfUnsubable";

@Component({
  selector: "counter",
  template: `
    <div>Count {{ count }}</div>
  `
})
export class CounterComponent extends SelfUnsubable {
  count = 0;

  private manualSub: Subscription;

  ngOnInit() {
    // unsubscribed manually
    this.manualSub = this.subscribe(interval(500), value => {
      this.count++;
      console.log(value);
    });

    // unsubscribed when component is destroyed
    this.subscribe(interval(1000), value => {
      this.count++;
      console.log(value);
    });

    setTimeout(this.unSubManually, 600);
  }

  unSubManually() {
    this.unsubscribe(this.manualSub);
  }
}
```

But wait, there's more. We can still do better.

> Try your best not to subscribe in the first place!

Why is it that you are introducing imperative programming by subscribing to your reactive streams in the first place? The `async` pipe is there to handle exactly this problem. You can even use `OnPush` change detection strategy if you are just putting the stream directly into your components. This is much more effective than relying on zone.js based default change detection strategy. Here are two helpful talks on this topic:

%[https://www.youtube.com/watch?v=-4cwkHNguXE]

%[https://www.youtube.com/watch?v=Z76QlSpYcck]

## NgRx Data

![NgRx Data: actions, effects, reducers, dispatchers and selectors, from John Papa's ng-conf 2019 talk](https://cdn.hashnode.com/uploads/covers/5e12c7f4490269cb3022a50c/8a329c81-089b-4e04-b69b-3da6c587fc60.jpg align="center")

As NgRx developers are cautious to point out, you do not usually need NgRx. By this they usually mean that your app probably does not have use cases to justify the hundreds of lines of code bloat that NgRx requires for each of your state models.

A neat boilerplate code reduction can be achieved by `@ngrx/data`. If you are already using NgRX, it goes without saying that you should at least consider using this library to significantly reduce your store related code's size. However, if you are not already using NgRX, should you use it now that `@ngrx/data` is there to simplify things for you?

I personally favor using a full-fledged client-side immutable database instead of some immutable'store'. This has become easier than ever since PouchDB showed up and brought sanity to in-browser database-like solutions. Do you really need all the indirections, actions, effects, reducers, dispatchers, and selectors for each of your models? Most, if not all, of the time, you just need a basic reading of pure functional programming practices and an actual database with immutability or append-only behavior. Also note that actions, effects, reducers, dispatchers, and selectors can be thought of as general coding patterns instead of NgRX exclusive ideas.

So, is NgRx completely avoidable for even the most complex state management use cases? Your mileage may vary with the Couch-Pouch-like solution for state management. It even allows for syncing the current state to a remote server, possibly running async analytics, e.g., on user behavior, with very few additional lines of code. There is a lot more that you usually need to do with your application state than just put it in a 'store' manager. Keep it all simple by just using a database and immutable data structures.

You can use PouchDB even with databases with topic-wise event hooks like the Realtime and Firestore databases from Firebase or with web APIs with webhooks or push / pub-sub semantics. In any case, complex UI states can be easily stored and managed in client side in-memory stores or browser-based databases with or without state management solutions, even with boilerplate reducing solutions like NgRx Data, NgXS or Akita.

One particularly remarkable use case of NgRx is the possibility to create truly reactive updates to Angular without using zone.js. Here is an excellent talk from Mike Ryan regarding this exciting possibility.

%[https://www.youtube.com/watch?v=rz-rcaGXhGk]

## More

Best practices and patterns for complicated software from big companies are not always the best for simpler projects. Here is the database the last section asked for, built small, with the patterns and anti-patterns it taught me.

The database is a log. A UI's state is the log of signed records the person and their peers have written, and everything on screen is a pure function of that log. The five NgRx words keep their jobs and lose their machinery. Actions are records. Effects are whatever runs outside the screen when a row lands, a session with a peer, a bridge, a reminder, and they read the log and append to it like anything else. Reducers are folds over the log. Dispatchers collapse into one function, `append`. Selectors are views. Undo becomes one more record, sync becomes a union, and time travel becomes a filter. And the zone-less reactivity the last section admired in NgRx is the default in Svelte 5's runes and Solid's signals, which update exactly what changed, with no zone.js anywhere.

The rest of this section builds it: a framework-free core in TypeScript, then the same small app twice, once in Svelte 5 and once in ReactiveScript, which compiles to Solid 2.0.

### The core: a log and its views

The core has no framework in it, so it runs the same in a browser, on a phone, on a server and in a test. A row is a signed record, cut to the fields a UI reads.

```ts
// view.ts
export interface Row {
  readonly id: string;              // a ULID: its first ten characters are a time
  readonly kind: string;
  readonly deviceId: string;
  readonly occurredAt: string;
  readonly supersedesId: string | null;
  readonly targetId: string | null;
  readonly payload: string;         // canonical JSON of the body
}

const ENCODING = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';

/** The time in a ULID's first ten characters, in milliseconds. */
export const idTime = (id: string): number =>
  [...id.slice(0, 10)].reduce((time, char) => time * 32 + ENCODING.indexOf(char), 0);

const cmp = (a: string, b: string) => (a < b ? -1 : a > b ? 1 : 0);

/** The timeline's order: time, then the device that wrote the row, then its id. */
export function byTimeline(a: Row, b: Row): number {
  return idTime(a.id) - idTime(b.id) || cmp(a.deviceId, b.deviceId) || cmp(a.id, b.id);
}

/** The rows nothing has superseded or retracted. Two edits of one row made apart both stay, as two heads. */
export function currentOf(rows: readonly Row[]): Row[] {
  const replaced = new Set<string>();
  for (const row of rows) {
    if (row.supersedesId !== null) replaced.add(row.supersedesId);
    if (row.kind === 'tombstone' && row.targetId !== null) replaced.add(row.targetId);
  }
  return rows.filter((row) => row.kind !== 'tombstone' && !replaced.has(row.id));
}

/** The log as it stood at `time`: every row written at or before it. */
export function asOf(rows: readonly Row[], time: number): Row[] {
  return rows.filter((row) => idTime(row.id) <= time);
}

/** A paragraph's text. */
export const textOf = (row: Row): string => (JSON.parse(row.payload) as { text: string }).text;
```

Those functions are the whole of the state logic. `currentOf` is the reducer, `asOf` is time travel, and both are pure. The log itself is a set of rows keyed by id, kept in timeline order, with a version that moves when something new arrives and a way to be told when it does:

```ts
// log.ts
import { byTimeline, type Row } from './view';

export interface Log {
  readonly version: number;
  rows(): readonly Row[];
  /** Merges by id and returns how many rows were new. */
  append(rows: readonly Row[]): number;
  subscribe(listener: () => void): () => void;
}

export function createLog(initial: readonly Row[] = []): Log {
  const byId = new Map<string, Row>();
  const listeners = new Set<() => void>();
  const state = { ordered: [] as readonly Row[], version: 0 };
  const log: Log = {
    get version() {
      return state.version;
    },
    rows: () => state.ordered,
    append(rows) {
      // The same id is the same row: nothing to merge, so only unseen ids count.
      const fresh = [...new Map(rows.filter((row) => !byId.has(row.id)).map((row) => [row.id, row] as const)).values()];
      for (const row of fresh) byId.set(row.id, row);
      if (fresh.length > 0) {
        state.ordered = [...byId.values()].sort(byTimeline);
        state.version += 1;
        for (const listener of listeners) listener();
      }
      return fresh.length;
    },
    subscribe(listener) {
      listeners.add(listener);
      return () => void listeners.delete(listener);
    },
  };
  log.append(initial);
  return log;
}
```

`append` is the dispatcher, the only way in, and it is a union. Rows the person writes go in through it; rows a peer sends go in through it; rows read back from storage at startup go in through it. Feed it the same rows in any order, any number of times, in any batches, and the log ends in the same state, which is the order independence [Unified Computations](https://risav.dev/matrix-computation) proves for whole networks, at the size of one screen. I check that on every build: a log fed six rows in three scrambled batches holds them in the same order as a log fed them at once.

Writing is a signed row, persisted and then appended:

```ts
// write.ts
export interface Writer {
  /** Signs a new row, stores it, and appends it to the log. */
  write(draft: { kind: string; body: unknown; supersedes?: string }): Promise<Row>;
  /** A tombstone that retracts `id`. */
  retract(id: string): Promise<Row>;
}

export function createWriter(log: Log, store: Store, signer: Signer): Writer {
  const commit = async (kind: string, body: unknown, supersedesId: string | null, targetId: string | null) => {
    const row = await signer.sign({ kind, payload: canonicalJson(body), supersedesId, targetId });
    await store.put(row); // append-only: the table has no UPDATE and no DELETE
    log.append([row]);
    return row;
  };
  return {
    write: ({ kind, body, supersedes }) => commit(kind, body, supersedes ?? null, null),
    retract: (id) => commit('tombstone', {}, null, id),
  };
}
```

There is no optimistic update to reconcile later. A row is final the moment it is signed, so the UI shows exactly what the log holds, and the log holds exactly what was signed.

### The app

A shared document: a list of paragraphs that several people add to, edit and delete, each from their own device, synced peer to peer. It has a slider that shows the document as it stood at any earlier moment, which most apps never offer because their state cannot answer the question.

#### Svelte 5, with TypeScript

Svelte 5 lets a class hold reactive state through runes, and `createSubscriber` from `svelte/reactivity` connects an outside source of changes, here the log, to anything that reads it. The binding is one class, in a `.svelte.ts` module:

```ts
// live-log.svelte.ts
import { createSubscriber } from 'svelte/reactivity';
import type { Log } from './log';
import { currentOf, type Row } from './view';

export class LiveLog {
  #log: Log;
  #subscribe: () => void;

  constructor(log: Log) {
    this.#log = log;
    this.#subscribe = createSubscriber((update) => log.subscribe(update));
  }

  /** Every row, in timeline order; reading it in an effect or a derived subscribes to the log. */
  get rows(): readonly Row[] {
    this.#subscribe();
    return this.#log.rows();
  }

  current = $derived(currentOf(this.rows));
}
```

The subscription starts when the first effect or template reads `rows` and stops when the last one goes away, because `log.subscribe` returns its own cleanup and `createSubscriber` calls it. And the component:

```svelte
<!-- Document.svelte -->
<script lang="ts">
  import type { LiveLog } from './live-log.svelte';
  import type { Writer } from './write';
  import { asOf, currentOf, idTime, textOf, type Row } from './view';

  let { live, writer }: { live: LiveLog; writer: Writer } = $props();

  let draft = $state('');
  let at = $state<number | null>(null); // null: now

  const first = $derived(live.rows.length > 0 ? idTime(live.rows[0]!.id) : 0);
  const last = $derived(live.rows.length > 0 ? idTime(live.rows[live.rows.length - 1]!.id) : 0);
  const shown = $derived(at === null ? live.current : currentOf(asOf(live.rows, at)));
  const paragraphs = $derived(shown.filter((row) => row.kind === 'doc:paragraph'));

  async function add() {
    if (draft.trim() === '') return;
    await writer.write({ kind: 'doc:paragraph', body: { text: draft.trim() } });
    draft = '';
  }

  async function edit(row: Row, text: string) {
    if (text !== textOf(row)) await writer.write({ kind: 'doc:paragraph', body: { text }, supersedes: row.id });
  }
</script>

<label>
  As of
  <input type="range" min={first} max={last} value={at ?? last}
    oninput={(e) => (at = Number(e.currentTarget.value))} />
  <button onclick={() => (at = null)} disabled={at === null}>Now</button>
</label>

<ol>
  {#each paragraphs as row (row.id)}
    <li>
      <p contenteditable={at === null} onblur={(e) => edit(row, e.currentTarget.textContent ?? '')}>
        {textOf(row)}
      </p>
      {#if at === null}<button onclick={() => writer.retract(row.id)}>Delete</button>{/if}
    </li>
  {/each}
</ol>

{#if at === null}
  <form onsubmit={(e) => { e.preventDefault(); add(); }}>
    <input bind:value={draft} placeholder="A new paragraph" />
    <button disabled={draft.trim() === ''}>Add</button>
  </form>
{/if}
```

The component keeps to Svelte 5's runes and the docs' best practices. Props come from `$props()`. The draft and the slider's position are `$state`, the only two values this screen writes, and they are declared with `let` because they are reassigned. Everything computed is a `const` `$derived`, events are `onclick`, `oninput`, `onblur` and `onsubmit` attributes, the list is a keyed `each`, and there is no `$effect` anywhere: the log is an outside source, and `createSubscriber` is how the docs say to read one. Nothing in the component writes state that the log does not hold, except the draft being typed and the position of the slider, which belong to this screen alone.

#### ReactiveScript

ReactiveScript is Ryan Carniato's language for reactivity, and it compiles to plain Solid 2.0. A `source` is the only kind of name that can be written, with `:=`; a name defined with `=` is an equation, always true and recomputed when what it reads changes; writes happen only in actions and handlers; and an action that awaits must handle its own failure. Those rules line up with the log almost one for one.

Plain TypeScript reaches a `.rx` file through a declaration file, which says which functions are pure, which do I/O, and which are primitives that hand back a value the compiler should follow. The core above is declared once:

```tsx
// ui.d.rx: the framework-free core, declared once for .rx
export type Row = { id: string; kind: string; deviceId: string; occurredAt: string; supersedesId: string | null; targetId: string | null; payload: string }

export pure fn idTime(id: string): number
export pure fn currentOf(rows: Row[]): Row[]
export pure fn asOf(rows: Row[], time: number): Row[]
export pure fn textOf(row: Row): string
export pure fn createRows(): ref Row[]

export fn write(draft: { kind: string; body: unknown; supersedes?: string }): Promise<Row>
export fn retract(id: string): Promise<Row>
```

`createRows` is the one primitive, and it is five lines of Solid:

```ts
// live.ts
import { createSignal, onCleanup } from 'solid-js';
import { log } from './app';

/** The log as a Solid accessor that follows it, for as long as its owner lives. */
export function createRows() {
  const [rows, setRows] = createSignal(log.rows());
  onCleanup(log.subscribe(() => setRows(log.rows())));
  return rows;
}
```

`ui.ts` re-exports the core, `createRows` and the writer's two functions, and the app's entry point makes the log and the writer:

```ts
// app.ts
export const log = createLog(await store.all());
const writer = createWriter(log, store, signer);
export const write = writer.write;
export const retract = writer.retract;
```

The document itself:

```tsx
// document.rx
import { Row, asOf, currentOf, idTime, textOf, createRows, write, retract } from "./ui.js"

component Paragraph(props: { row: Row; live: boolean; onEdit: (row: Row, text: string) => void; onRemove: (id: string) => void }) {
  <li>
    <p contentEditable={props.live} onBlur={e => { props.onEdit(props.row, e.currentTarget.textContent ?? "") }}>{textOf(props.row)}</p>
    {if props.live { <button onClick={() => { props.onRemove(props.row.id) }}>Delete</button> }}
  </li>
}

export default component Document() {
  rows = createRows()
  source draft := ""
  source at: number | null := null
  source failed: string | null := null

  current = currentOf(rows)
  first = rows.length > 0 ? idTime(rows[0].id) : 0
  last = rows.length > 0 ? idTime(rows[rows.length - 1].id) : 0
  shown = at === null ? current : currentOf(asOf(rows, at))
  paragraphs = shown.filter(row => row.kind === "doc:paragraph")
  canAdd = draft.trim() !== ""

  action add() {
    if (!canAdd) return
    try {
      await write({ kind: "doc:paragraph", body: { text: draft.trim() } })
      draft := ""
    } catch (e) {
      failed := e.message
    }
  }

  action edit(row: Row, text: string) {
    if (text === textOf(row)) return
    try {
      await write({ kind: "doc:paragraph", body: { text }, supersedes: row.id })
    } catch (e) {
      failed := e.message
    }
  }

  action remove(id: string) {
    try {
      await retract(id)
    } catch (e) {
      failed := e.message
    }
  }

  <main>
    <label>
      As of{" "}
      <input type="range" min={first} max={last} value={at ?? last} onInput={e => { at := e.target.valueAsNumber }} />
      <button disabled={at === null} onClick={() => { at := null }}>Now</button>
    </label>
    <ol>
      {for row in paragraphs {
        <Paragraph row={row} live={at === null} onEdit={(r, text) => { edit(r, text) }} onRemove={id => { remove(id) }} />
      }}
    </ol>
    {if at === null {
      <form onSubmit={e => { e.preventDefault(); add() }}>
        <input value={draft} onInput={e => { draft := e.target.value }} placeholder="A new paragraph" />
        <button disabled={!canAdd}>Add</button>
      </form>
    }}
    {if failed !== null { <p role="alert">{failed}</p> }}
  </main>
}
```

`rows` is an equation over the log, and the compiler reads the accessor for us, so every other name that is not a source is an equation over `rows`. The sources are the draft, the slider and the last failure, which belong to this screen. Nothing in the file can write `rows`; only the log's `append` changes what it follows. ReactiveScript's checker enforces the rest statically, and it passes this file clean: a write to an equation is an error, a write outside an action or a handler is an error, and so is an action that awaits without handling its failure.

### What a peer sees

The document above has no sync code in it, and needs none. A session with a peer, the one the sixth section of [Mathematics' Architecture & Processes](https://risav.dev/mathematics-architecture-and-processes) describes, ends in `log.append(rowsFromPeer)`. The listener fires, the screen updates, and the peer's paragraphs appear in timeline order between the person's own. A peer's edit to a paragraph shows as an edit, because it is a row that supersedes the old one, signed by the peer.

The remote server of the NgRx section fits the same picture: a server is one more peer, and a sink, holding rows it did not write and answering to their signers. Analytics on someone's behavior belong to that person, run where the person's records are, and leave no score on anyone.

Two people editing the same paragraph apart from each other write two rows that supersede the same row. `currentOf` keeps both, as two heads. A last-writer-wins store would pick one silently, by arrival or by clock. Showing both is the honest answer when two people changed the same thing, and it lets the people decide: whoever resolves it writes a third row that supersedes both heads.

### Patterns

These are the patterns, in the order they paid for themselves.

1. Actions are records. A button press that changes anything writes a signed row; the row is the action, the audit trail and the sync message at once.
2. Reducers are folds over the log, and they are pure. `currentOf` runs in a test with no framework and no database.
3. Selectors are views. A screen asks for a projection of the log, and the same projection serves the screen, the peer and the export.
4. Undo is a record. Undoing an edit writes the earlier text as a row that supersedes the edit; undoing a delete writes the deleted text as a row that supersedes the deleted one. History stays readable.
5. Time travel is a filter by id. `asOf` needs no snapshots and no event store, because every row already carries its time.
6. Sync is a union. Merge by id, cursor by `max(id)` per device, and nothing to repair after a crash.
7. Persistence is append. The table has no `UPDATE` and no `DELETE`, and a backup is a copy of the rows.
8. Local state is local. The draft being typed and the slider's position belong to one screen and are never written to the log.

Patterns 1 and 7 have a larger version together. A signed append-only log whose hashes are published where anyone can check them gives the same guarantee people go to a blockchain for: nothing written can be changed without everyone being able to tell. It gives that guarantee without the energy bill, and without a token.

### Anti-patterns

The anti-patterns are the patterns turned over.

1. Editing in place. A row rewritten is a history lost and a signature broken.
2. Storing derived state as truth. A cached count or a denormalized field that is written back becomes a second source, and second sources drift.
3. Ordering by arrival. The order rows arrive in is an accident of the network. Order by the timeline, which every device computes the same way.
4. Pending flags. An "optimistic" row that is shown before it exists can lie. Sign first, then show; a signature is fast.
5. Picking a winner silently. Two heads are information. Show them. PouchDB's replication, which the NgRx section praises, picks a deterministic winning revision and keeps the others as conflicts, which is not a join; over signed rows every revision stays a record, and choosing one is a step with a recorded rule or a co-signature.
6. A sink that becomes a source. A server or a cache that holds other people's rows and starts answering as if they were its own has taken the authority the rows' signers hold. When a sink and a source disagree, the source wins.
7. One global store. A single store on a server for everyone's records is the platform in the middle this series keeps refusing.

### The languages of this series

This series works in JS and TypeScript, Svelte, RxJS, ScalaJS, ReasonML, Idris and Lean. TypeScript carries the core here, because it runs everywhere a UI does. Svelte 5 carries one screen, and ReactiveScript, which is newer than that list, carries the other; the two versions differ only in how a framework is told the log changed. RxJS needs nothing new: `subscribe` is already the shape an Observable wants, and `currentOf` is a `map`. Lean carries the laws, in [Mathematics' Architecture & Processes](https://risav.dev/mathematics-architecture-and-processes) and in [Specs as Laws](https://risav.dev/specs-as-laws). Idris 2 carries the rules a screen should not be trusted with: [Eyes, Minds: The Big Picture](https://risav.dev/matrix-minds) states an agent's draft as a type that is spent the moment a person signs or discards it, and [Mathematics' Anarchitecture & Processes](https://risav.dev/mathematics-anarchitecture-and-processes) states the log's own rule, that appending is the only way to make it longer.

The suggestion in the NgRx section already held the design: keep the data immutable and append-only, and let the screen follow.

#### Readings

- Martin Kleppmann, Adam Wiggins, Peter van Hardenberg and Mark McGranaghan, "Local-First Software: You Own Your Data, in Spite of the Cloud" (2019).
- Pat Helland, "Immutability Changes Everything" (2015).
- The Svelte 5 documentation on `$state`, `$derived`, `$props`, best practices, and `createSubscriber` in `svelte/reactivity`.
- Ryan Carniato and the Solid team, *ReactiveScript: Reactivity as a Language*.
- Risav Karna, [Collaboration Is Composition](https://zenodo.org/records/24026645) (2026).