# RxJS Operator Behaviors

> Succinct behavior descriptions generated from the RxJS Operator Semantic Fingerprints.

Each coordinate identifies a semantic action performed during execution. The action list explains how that coordinate appears in the behavior of the specific operator.

## Semantic coordinate legend

| Coordinate | Action |
|---:|---|
| 1 | transform |
| 2 | select |
| 3 | remember |
| 4 | combine |
| 5 | group |
| 6 | schedule |
| 7 | order |
| 8 | repeat |
| 9 | recover |
| 10 | terminate |
| 11 | share |
| 12 | manage execution lifecycle |

## How to read an operator profile

```text
operator → {semantic coordinates}
```

The coordinates form the operator's compact semantic fingerprint. The bullets translate that fingerprint into a human-readable behavior description.

## `ajax`

`ajax → {12}`

`ajax` must coordinate one dimension:

- manage creation and teardown of the source execution.

## `bindCallback`

`bindCallback → {12}`

`bindCallback` must coordinate one dimension:

- manage creation and teardown of the source execution.

## `bindNodeCallback`

`bindNodeCallback → {9, 12}`

`bindNodeCallback` must coordinate several dimensions:

- recover the callback's failure argument through the failure channel;
- manage creation and teardown of the source execution.

## `defer`

`defer → {12}`

`defer` must coordinate one dimension:

- manage lazy creation of a fresh source execution for every participant.

## `empty`

`empty → {10, 12}`

`empty` must coordinate several dimensions:

- terminate successfully without producing a value;
- manage creation and teardown of the source execution.

## `from`

`from → {1, 12}`

`from` must coordinate several dimensions:

- transform a supported input into a dataflow;
- manage creation and teardown of the source execution.

## `fromEvent`

`fromEvent → {12}`

`fromEvent` must coordinate one dimension:

- manage creation and teardown of the source execution.

## `fromEventPattern`

`fromEventPattern → {12}`

`fromEventPattern` must coordinate one dimension:

- manage creation and teardown of the source execution.

## `generate`

`generate → {1, 2, 3, 7, 8, 10, 12}`

`generate` must coordinate several dimensions:

- transform successive generated states into output values;
- select which values or executions are allowed to continue;
- remember the current generated position or state;
- produce generated values in their defined sequence order;
- repeat the generation step while its continuation condition holds;
- terminate generation when its configured boundary is reached;
- manage creation and teardown of the source execution.

## `interval`

`interval → {3, 6, 7, 8, 12}`

`interval` must coordinate several dimensions:

- remember the current generated position or state;
- schedule the production of generated values;
- produce generated values in their defined sequence order;
- repeat scheduled value production according to the configured period;
- manage creation and teardown of the source execution.

## `of`

`of → {7, 12}`

`of` must coordinate several dimensions:

- produce generated values in their defined sequence order;
- manage creation and teardown of the source execution.

## `range`

`range → {3, 7, 8, 10, 12}`

`range` must coordinate several dimensions:

- remember the current generated position or state;
- produce generated values in their defined sequence order;
- repeat generation until the configured count is reached;
- terminate generation when its configured boundary is reached;
- manage creation and teardown of the source execution.

## `throwError`

`throwError → {10, 12}`

`throwError` must coordinate several dimensions:

- terminate immediately with failure;
- manage creation and teardown of the source execution.

## `timer`

`timer → {3, 6, 7, 8, 12}`

`timer` must coordinate several dimensions:

- remember the current generated position or state;
- schedule the production of generated values;
- produce generated values in their defined sequence order;
- repeat scheduled value production according to the configured period;
- manage creation and teardown of the source execution.

## `iif`

`iif → {2, 12}`

`iif` must coordinate several dimensions:

- select one of two input processes at execution time;
- manage creation and teardown of the source execution.

## `combineLatest`

`combineLatest → {3, 4, 12}`

`combineLatest` must coordinate several dimensions:

- remember the latest available value from each participating input;
- combine the latest values from all participating inputs;
- manage subscriptions to all participating input executions.

## `concat`

`concat → {4, 7, 12}`

`concat` must coordinate several dimensions:

- combine process outputs sequentially;
- preserve outer arrival order by completing one process before starting the next;
- manage subscriptions to all participating input executions.

## `forkJoin`

`forkJoin → {3, 4, 10, 12}`

`forkJoin` must coordinate several dimensions:

- remember the latest value from every input until all inputs finish;
- combine the final remembered values after every input finishes;
- terminate after all participating inputs finish and the final combination is produced;
- manage subscriptions to all participating input executions.

## `merge`

`merge → {4, 12}`

`merge` must coordinate several dimensions:

- combine values from concurrently active processes into one output;
- manage subscriptions to all participating input executions.

## `partition`

`partition → {2, 5, 12}`

`partition` must coordinate several dimensions:

- select values into one of two predicate-defined paths;
- group incoming values into matching and non-matching paths;
- manage subscriptions to all participating input executions.

## `race`

`race → {2, 4, 12}`

`race` must coordinate several dimensions:

- select the first competing input that produces a notification;
- combine competing inputs behind one selected output path;
- manage subscriptions to all participating input executions.

## `zip`

`zip → {3, 4, 7, 12}`

`zip` must coordinate several dimensions:

- remember unmatched values until corresponding values are available;
- combine corresponding values by position;
- order combinations by corresponding input position;
- manage subscriptions to all participating input executions.

## `buffer`

`buffer → {1, 3, 4, 5, 7}`

`buffer` must coordinate several dimensions:

- transform individual incoming values into collection values;
- remember the values currently collected for a future result;
- combine several incoming values into one collection;
- group incoming values into collection values;
- preserve incoming-value order inside each collection.

## `bufferCount`

`bufferCount → {1, 3, 4, 5, 7}`

`bufferCount` must coordinate several dimensions:

- transform individual incoming values into collection values;
- remember the values currently collected for a future result;
- combine several incoming values into one collection;
- group incoming values into collection values;
- preserve incoming-value order inside each collection.

## `bufferTime`

`bufferTime → {1, 3, 4, 5, 6, 7}`

`bufferTime` must coordinate several dimensions:

- transform individual incoming values into collection values;
- remember the values currently collected for a future result;
- combine several incoming values into one collection;
- group incoming values into collection values;
- schedule collection boundaries;
- preserve incoming-value order inside each collection.

## `bufferToggle`

`bufferToggle → {1, 3, 4, 5, 7, 12}`

`bufferToggle` must coordinate several dimensions:

- transform individual incoming values into collection values;
- remember the values currently collected for a future result;
- combine several incoming values into one collection;
- group incoming values into collection values;
- preserve incoming-value order inside each collection;
- manage the supporting execution used to control value passage.

## `bufferWhen`

`bufferWhen → {1, 3, 4, 5, 7, 12}`

`bufferWhen` must coordinate several dimensions:

- transform individual incoming values into collection values;
- remember the values currently collected for a future result;
- combine several incoming values into one collection;
- group incoming values into collection values;
- preserve incoming-value order inside each collection;
- manage the supporting execution used to control value passage.

## `concatMap`

`concatMap → {1, 3, 4, 7, 12}`

`concatMap` must coordinate several dimensions:

- transform every incoming value into a value-producing process;
- remember active work and values waiting in the queue;
- combine process outputs sequentially;
- preserve outer arrival order by completing one process before starting the next;
- manage queued process creation, completion, cancellation, and teardown.

## `concatMapTo`

`concatMapTo → {3, 4, 7, 12}`

`concatMapTo` must coordinate several dimensions:

- remember active work and values waiting in the queue;
- combine process outputs sequentially;
- preserve outer arrival order by completing one process before starting the next;
- manage queued process creation, completion, cancellation, and teardown.

## `exhaust`

`exhaust → {2, 3, 4, 7, 12}`

`exhaust` must coordinate several dimensions:

- select new work only while no process is active;
- remember whether a process is currently active;
- combine the outer dataflow with the currently accepted process;
- preserve the accepted process until it finishes before considering later work;
- manage the accepted process while ignoring new work during its lifetime.

## `exhaustMap`

`exhaustMap → {1, 2, 3, 4, 7, 12}`

`exhaustMap` must coordinate several dimensions:

- transform every incoming value into a value-producing process;
- select new work only while no process is active;
- remember whether a process is currently active;
- combine the outer dataflow with the currently accepted process;
- preserve the accepted process until it finishes before considering later work;
- manage the accepted process while ignoring new work during its lifetime.

## `expand`

`expand → {1, 3, 4, 8, 12}`

`expand` must coordinate several dimensions:

- transform every incoming value into a value-producing process;
- remember recursively generated work that is active or waiting;
- combine original values with recursively generated values;
- repeat the projection recursively for newly produced values;
- manage the lifecycles of concurrently active processes.

## `groupBy`

`groupBy → {1, 2, 3, 5, 12}`

`groupBy` must coordinate several dimensions:

- transform one dataflow into keyed group processes;
- select which values or executions are allowed to continue;
- remember the currently established keyed groups;
- group incoming values by key;
- manage creation, completion, and teardown of grouped processes.

## `map`

`map → {1}`

`map` must coordinate one dimension:

- transform every incoming value.

## `mapTo`

`mapTo → {1}`

`mapTo` must coordinate one dimension:

- transform every incoming value into the configured constant value.

## `mergeMap`

`mergeMap → {1, 3, 4, 12}`

`mergeMap` must coordinate several dimensions:

- transform every incoming value into a value-producing process;
- remember the set of currently active processes;
- combine values from concurrently active processes into one output;
- manage the lifecycles of concurrently active processes.

## `mergeMapTo`

`mergeMapTo → {3, 4, 12}`

`mergeMapTo` must coordinate several dimensions:

- remember the set of currently active processes;
- combine values from concurrently active processes into one output;
- manage the lifecycles of concurrently active processes.

## `mergeScan`

`mergeScan → {1, 3, 4, 12}`

`mergeScan` must coordinate several dimensions:

- transform incoming values into state-producing processes;
- remember the current accumulated state and active state-producing work;
- combine incoming values with accumulated state through state-producing processes;
- manage the lifecycles of concurrently active processes.

## `pairwise`

`pairwise → {1, 3, 4, 5, 7}`

`pairwise` must coordinate several dimensions:

- transform successive values into adjacent pairs;
- remember the previous incoming value;
- combine the previous and current values into a pair;
- group adjacent incoming values into pairs;
- preserve adjacency and arrival order within every pair.

## `pluck`

`pluck → {1}`

`pluck` must coordinate one dimension:

- transform every incoming object into the value at the configured property path.

## `scan`

`scan → {1, 3, 4, 7}`

`scan` must coordinate several dimensions:

- transform incoming values into successive states;
- remember the current accumulated state;
- combine every incoming value with the current state;
- process state changes in incoming-value order.

## `switchScan`

`switchScan → {1, 2, 3, 4, 12}`

`switchScan` must coordinate several dimensions:

- transform incoming values into state-producing processes;
- select only the most recently started process;
- remember the current accumulated state and active state-producing work;
- combine incoming values with accumulated state through state-producing processes;
- manage creation, replacement, cancellation, and teardown of the latest process.

## `switchMap`

`switchMap → {1, 2, 3, 4, 12}`

`switchMap` must coordinate several dimensions:

- transform every incoming value into a value-producing process;
- select only the newest process;
- remember the currently active process;
- combine the outer dataflow with values from the newest process;
- manage the creation, replacement, cancellation, and teardown of those processes.

## `switchMapTo`

`switchMapTo → {2, 3, 4, 12}`

`switchMapTo` must coordinate several dimensions:

- select only the most recently started process;
- remember the currently active process;
- combine the outer dataflow with values from the newest process;
- manage creation, replacement, cancellation, and teardown of the latest process.

## `window`

`window → {1, 3, 5, 7, 12}`

`window` must coordinate several dimensions:

- transform one outer dataflow into a dataflow of window processes;
- remember the currently active windows;
- group incoming values into window processes;
- preserve incoming-value order inside each window;
- manage creation, completion, and teardown of grouped processes.

## `windowCount`

`windowCount → {1, 3, 5, 7, 12}`

`windowCount` must coordinate several dimensions:

- transform one outer dataflow into a dataflow of window processes;
- remember the currently active windows;
- group incoming values into window processes;
- preserve incoming-value order inside each window;
- manage creation, completion, and teardown of grouped processes.

## `windowTime`

`windowTime → {1, 3, 5, 6, 7, 12}`

`windowTime` must coordinate several dimensions:

- transform the outer structure;
- remember active windows;
- group values into windows;
- schedule window boundaries;
- preserve value ordering;
- manage window lifecycles.

## `windowToggle`

`windowToggle → {1, 3, 5, 7, 12}`

`windowToggle` must coordinate several dimensions:

- transform one outer dataflow into a dataflow of window processes;
- remember the currently active windows;
- group incoming values into window processes;
- preserve incoming-value order inside each window;
- manage creation, completion, and teardown of grouped processes.

## `windowWhen`

`windowWhen → {1, 3, 5, 7, 12}`

`windowWhen` must coordinate several dimensions:

- transform one outer dataflow into a dataflow of window processes;
- remember the currently active windows;
- group incoming values into window processes;
- preserve incoming-value order inside each window;
- manage creation, completion, and teardown of grouped processes.

## `audit`

`audit → {2, 3, 12}`

`audit` must coordinate several dimensions:

- select which values survive the operator's temporal policy;
- remember the value or temporal state required by the selection policy;
- manage the supporting execution used to control value passage.

## `auditTime`

`auditTime → {2, 3, 6, 12}`

`auditTime` must coordinate several dimensions:

- select which values survive the operator's temporal policy;
- remember the value or temporal state required by the selection policy;
- schedule the temporal boundary used by the selection policy;
- manage pending temporal work and its cancellation or teardown.

## `debounce`

`debounce → {2, 3, 12}`

`debounce` must coordinate several dimensions:

- select which values survive the operator's temporal policy;
- remember the value or temporal state required by the selection policy;
- manage the supporting execution used to control value passage.

## `debounceTime`

`debounceTime → {2, 3, 6, 12}`

`debounceTime` must coordinate several dimensions:

- select which values survive the operator's temporal policy;
- remember the value or temporal state required by the selection policy;
- schedule the temporal boundary used by the selection policy;
- manage pending temporal work and its cancellation or teardown.

## `distinct`

`distinct → {2, 3}`

`distinct` must coordinate several dimensions:

- select values that are distinct according to the configured comparison policy;
- remember values required for future distinctness comparisons.

## `distinctUntilChanged`

`distinctUntilChanged → {2, 3}`

`distinctUntilChanged` must coordinate several dimensions:

- select values that are distinct according to the configured comparison policy;
- remember values required for future distinctness comparisons.

## `distinctUntilKeyChanged`

`distinctUntilKeyChanged → {2, 3}`

`distinctUntilKeyChanged` must coordinate several dimensions:

- select values that are distinct according to the configured comparison policy;
- remember values required for future distinctness comparisons.

## `elementAt`

`elementAt → {2, 3, 9, 10, 12}`

`elementAt` must coordinate several dimensions:

- select the value that satisfies the configured positional or predicate condition;
- remember the count, state, or values required by the selection policy;
- recover from a missing selected value with the configured default when available;
- terminate as soon as the required result is determined;
- manage early source cancellation after the result terminates.

## `filter`

`filter → {2}`

`filter` must coordinate one dimension:

- select which incoming values continue.

## `first`

`first → {2, 9, 10, 12}`

`first` must coordinate several dimensions:

- select the value that satisfies the configured positional or predicate condition;
- recover from a missing selected value with the configured default when available;
- terminate as soon as the required result is determined;
- manage early source cancellation after the result terminates.

## `ignoreElements`

`ignoreElements → {2}`

`ignoreElements` must coordinate one dimension:

- select no ordinary incoming values for delivery.

## `last`

`last → {2, 3, 9, 10}`

`last` must coordinate several dimensions:

- select the value that satisfies the configured positional or predicate condition;
- remember the count, state, or values required by the selection policy;
- recover from a missing selected value with the configured default when available;
- terminate after source completion determines the selected result.

## `sample`

`sample → {2, 3, 4, 12}`

`sample` must coordinate several dimensions:

- select which values survive the operator's temporal policy;
- remember the value or temporal state required by the selection policy;
- combine participating values or executions into one result;
- manage the supporting execution used to control value passage.

## `sampleTime`

`sampleTime → {2, 3, 6, 12}`

`sampleTime` must coordinate several dimensions:

- select which values survive the operator's temporal policy;
- remember the value or temporal state required by the selection policy;
- schedule the temporal boundary used by the selection policy;
- manage pending temporal work and its cancellation or teardown.

## `single`

`single → {2, 3, 10}`

`single` must coordinate several dimensions:

- select the value that satisfies the configured positional or predicate condition;
- remember the count, state, or values required by the selection policy;
- terminate after source completion determines the selected result.

## `skip`

`skip → {2, 3}`

`skip` must coordinate several dimensions:

- select values that remain after the configured skipping policy;
- remember the count, state, or values required by the selection policy.

## `skipLast`

`skipLast → {2, 3}`

`skipLast` must coordinate several dimensions:

- select values that remain after the configured skipping policy;
- remember the count, state, or values required by the selection policy.

## `skipUntil`

`skipUntil → {2, 3, 12}`

`skipUntil` must coordinate several dimensions:

- select values that remain after the configured skipping policy;
- remember the count, state, or values required by the selection policy;
- manage the supporting execution used to control value passage.

## `skipWhile`

`skipWhile → {2, 3}`

`skipWhile` must coordinate several dimensions:

- select values that remain after the configured skipping policy;
- remember the count, state, or values required by the selection policy.

## `take`

`take → {2, 3, 10, 12}`

`take` must coordinate several dimensions:

- select values that occur before the configured taking boundary;
- remember the count, state, or values required by the selection policy;
- terminate after the configured number of values has been accepted;
- manage early source cancellation after the result terminates.

## `takeLast`

`takeLast → {2, 3, 7, 10}`

`takeLast` must coordinate several dimensions:

- select values that occur before the configured taking boundary;
- remember the count, state, or values required by the selection policy;
- preserve or control the required value and execution order;
- terminate after source completion determines the selected result.

## `takeUntil`

`takeUntil → {2, 10, 12}`

`takeUntil` must coordinate several dimensions:

- select values that occur before the configured taking boundary;
- terminate when the stopping input produces its first signal;
- manage early source cancellation after the result terminates.

## `takeWhile`

`takeWhile → {2, 3, 10, 12}`

`takeWhile` must coordinate several dimensions:

- select values that occur before the configured taking boundary;
- remember the count, state, or values required by the selection policy;
- terminate when the supplied continuation condition stops holding;
- manage early source cancellation after the result terminates.

## `throttle`

`throttle → {2, 3, 12}`

`throttle` must coordinate several dimensions:

- select which values survive the operator's temporal policy;
- remember the value or temporal state required by the selection policy;
- manage the supporting execution used to control value passage.

## `throttleTime`

`throttleTime → {2, 3, 6, 12}`

`throttleTime` must coordinate several dimensions:

- select which values survive the operator's temporal policy;
- remember the value or temporal state required by the selection policy;
- schedule the temporal boundary used by the selection policy;
- manage pending temporal work and its cancellation or teardown.

## `combineLatestAll`

`combineLatestAll → {1, 3, 4, 12}`

`combineLatestAll` must coordinate several dimensions:

- transform a nested dataflow into a single output dataflow;
- remember the latest available value from each participating input;
- combine the latest values from all participating inputs;
- manage the lifecycles of dynamically participating input processes.

## `concatAll`

`concatAll → {1, 3, 4, 7, 12}`

`concatAll` must coordinate several dimensions:

- transform a nested dataflow into a single output dataflow;
- remember active work and values waiting in the queue;
- combine process outputs sequentially;
- preserve outer arrival order by completing one process before starting the next;
- manage queued process creation, completion, cancellation, and teardown.

## `exhaustAll`

`exhaustAll → {1, 2, 3, 4, 7, 12}`

`exhaustAll` must coordinate several dimensions:

- transform a nested dataflow into a single output dataflow;
- select new work only while no process is active;
- remember whether a process is currently active;
- combine the outer dataflow with the currently accepted process;
- preserve the accepted process until it finishes before considering later work;
- manage the accepted process while ignoring new work during its lifetime.

## `mergeAll`

`mergeAll → {1, 3, 4, 12}`

`mergeAll` must coordinate several dimensions:

- transform a nested dataflow into a single output dataflow;
- remember the set of currently active processes;
- combine values from concurrently active processes into one output;
- manage the lifecycles of concurrently active processes.

## `switchAll`

`switchAll → {1, 2, 3, 4, 12}`

`switchAll` must coordinate several dimensions:

- transform a nested dataflow into a single output dataflow;
- select only the most recently started process;
- remember the currently active process;
- combine the outer dataflow with values from the newest process;
- manage creation, replacement, cancellation, and teardown of the latest process.

## `startWith`

`startWith → {4, 7}`

`startWith` must coordinate several dimensions:

- combine configured prefix values with the incoming sequence;
- place configured values before values from the incoming sequence.

## `withLatestFrom`

`withLatestFrom → {1, 2, 3, 4, 12}`

`withLatestFrom` must coordinate several dimensions:

- transform each eligible primary value into a contextual combined value;
- select primary arrivals as the only combination triggers;
- remember the latest available value from each participating input;
- combine each eligible primary value with the latest supporting values;
- manage the primary and supporting input subscriptions.

## `multicast`

`multicast → {11, 12}`

`multicast` must coordinate several dimensions:

- share one connected source execution among multiple participants;
- manage connection, participation, disconnection, and teardown of the shared execution.

## `publish`

`publish → {11, 12}`

`publish` must coordinate several dimensions:

- share one connected source execution among multiple participants;
- manage connection, participation, disconnection, and teardown of the shared execution.

## `publishBehavior`

`publishBehavior → {3, 11, 12}`

`publishBehavior` must coordinate several dimensions:

- remember the value history required by the configured sharing behavior;
- share one execution together with a current remembered value;
- manage connection, participation, disconnection, and teardown of the shared execution.

## `publishLast`

`publishLast → {2, 3, 10, 11, 12}`

`publishLast` must coordinate several dimensions:

- select which values or executions are allowed to continue;
- remember the value history required by the configured sharing behavior;
- terminate the shared execution after publishing its retained final value;
- share the final retained value after successful completion;
- manage connection, participation, disconnection, and teardown of the shared execution.

## `publishReplay`

`publishReplay → {3, 7, 11, 12}`

`publishReplay` must coordinate several dimensions:

- remember the value history required by the configured sharing behavior;
- preserve replay order for later participants;
- share one execution together with replayable value history;
- manage connection, participation, disconnection, and teardown of the shared execution.

## `share`

`share → {11, 12}`

`share` must coordinate several dimensions:

- share one source execution among overlapping participants;
- manage connection, participation, disconnection, and teardown of the shared execution.

## `catchError`

`catchError → {2, 4, 9, 10, 12}`

`catchError` must coordinate several dimensions:

- select the continuation path after a failure;
- combine the successful prefix with the selected continuation process;
- recover from failure by continuing with a replacement process;
- determine final termination from the source or its recovery path;
- manage the transition from the failed execution to its replacement.

## `retry`

`retry → {3, 8, 9, 10, 12}`

`retry` must coordinate several dimensions:

- remember the current re-execution attempt and recovery state;
- repeat the original execution after failure;
- recover from failure by starting the original execution again;
- determine final termination from the source or its recovery path;
- manage failed attempts, resubscription, cancellation, and teardown.

## `retryWhen`

`retryWhen → {2, 3, 4, 8, 9, 10, 12}`

`retryWhen` must coordinate several dimensions:

- select the continuation path after a failure;
- remember the current re-execution attempt and recovery state;
- combine the successful prefix with the selected continuation process;
- repeat the original execution when the recovery controller permits it;
- recover from failure under the control of a recovery process;
- determine final termination from the source or its recovery path;
- manage failed attempts, resubscription, cancellation, and teardown.

## `tap`

`tap → {}`

`tap` has no assigned dimension in the current twelve-coordinate model.

## `delay`

`delay → {3, 6, 7, 12}`

`delay` must coordinate several dimensions:

- remember values whose delivery is still pending;
- schedule when pending values are released;
- control the delivery order of pending delayed values;
- manage pending temporal work and its cancellation or teardown.

## `delayWhen`

`delayWhen → {3, 6, 7, 12}`

`delayWhen` must coordinate several dimensions:

- remember values whose delivery is still pending;
- schedule when pending values are released;
- control the delivery order of pending delayed values;
- manage pending temporal work and its cancellation or teardown.

## `dematerialize`

`dematerialize → {1, 7, 10}`

`dematerialize` must coordinate several dimensions:

- transform descriptive notification values into values and terminal events;
- preserve represented notification order while restoring protocol behavior;
- terminate according to the represented terminal notification.

## `materialize`

`materialize → {1, 7, 9, 10}`

`materialize` must coordinate several dimensions:

- transform values and terminal events into ordinary descriptive values;
- preserve notification order while representing notifications as values;
- recover the failure channel as an ordinary descriptive value;
- terminate successfully after representing the source's terminal event.

## `observeOn`

`observeOn → {6, 7, 12}`

`observeOn` must coordinate several dimensions:

- schedule downstream notification delivery;
- control execution ordering across the scheduling boundary;
- manage pending scheduled notification deliveries and their cancellation.

## `subscribeOn`

`subscribeOn → {6, 7, 12}`

`subscribeOn` must coordinate several dimensions:

- schedule when the upstream execution begins;
- control execution ordering across the scheduling boundary;
- manage the scheduled start and teardown of the upstream execution.

## `timeInterval`

`timeInterval → {1, 3}`

`timeInterval` must coordinate several dimensions:

- transform every value into a value paired with the elapsed interval;
- remember the time of the previous value.

## `timestamp`

`timestamp → {1}`

`timestamp` must coordinate one dimension:

- transform every value into a value paired with its observation time.

## `timeout`

`timeout → {2, 3, 6, 10, 12}`

`timeout` must coordinate several dimensions:

- select whether the source remains timely enough to continue;
- remember the current timing deadline and observed progress;
- schedule the deadline used to detect missing or late values;
- terminate or replace the source when the configured deadline is missed;
- manage pending temporal work and its cancellation or teardown.

## `timeoutWith`

`timeoutWith → {2, 3, 4, 6, 9, 10, 12}`

`timeoutWith` must coordinate several dimensions:

- select whether the source remains timely enough to continue;
- remember the current timing deadline and observed progress;
- combine the successful prefix with the selected continuation process;
- schedule the deadline used to detect missing or late values;
- recover from a missed deadline by continuing with a replacement process;
- terminate or replace the source when the configured deadline is missed;
- manage pending temporal work and its cancellation or teardown.

## `toArray`

`toArray → {1, 3, 4, 5, 7}`

`toArray` must coordinate several dimensions:

- transform individual incoming values into collection values;
- remember the values currently collected for a future result;
- combine several incoming values into one collection;
- group all incoming values into one final array;
- preserve incoming-value order inside each collection.

## `defaultIfEmpty`

`defaultIfEmpty → {1, 2, 3, 9}`

`defaultIfEmpty` must coordinate several dimensions:

- transform the complete input behavior into a derived result;
- select the condition or values contributing to the final result;
- remember the accumulated evidence required for the final result;
- recover from an empty input by producing a fallback value.

## `every`

`every → {1, 2, 3, 4, 10, 12}`

`every` must coordinate several dimensions:

- transform the complete input behavior into a derived result;
- select the condition or values contributing to the final result;
- remember the accumulated evidence required for the final result;
- combine accumulated evidence or values into a final result;
- terminate as soon as the required result is determined;
- manage early source cancellation after the result terminates.

## `find`

`find → {2, 10, 12}`

`find` must coordinate several dimensions:

- select the value that satisfies the configured positional or predicate condition;
- terminate as soon as the required result is determined;
- manage early source cancellation after the result terminates.

## `findIndex`

`findIndex → {1, 2, 3, 10, 12}`

`findIndex` must coordinate several dimensions:

- transform a successful match into its position;
- select the value that satisfies the configured positional or predicate condition;
- remember the accumulated evidence required for the final result;
- terminate as soon as the required result is determined;
- manage early source cancellation after the result terminates.

## `isEmpty`

`isEmpty → {1, 2, 3, 10, 12}`

`isEmpty` must coordinate several dimensions:

- transform the complete input behavior into a derived result;
- select the condition or values contributing to the final result;
- remember the accumulated evidence required for the final result;
- terminate as soon as the required result is determined;
- manage early source cancellation after the result terminates.

## `count`

`count → {1, 2, 3, 4}`

`count` must coordinate several dimensions:

- transform the complete input behavior into a derived result;
- select the condition or values contributing to the final result;
- remember the accumulated evidence required for the final result;
- combine accumulated evidence or values into a final result.

## `max`

`max → {1, 2, 3, 4}`

`max` must coordinate several dimensions:

- transform the complete input behavior into a derived result;
- select the condition or values contributing to the final result;
- remember the accumulated evidence required for the final result;
- combine accumulated evidence or values into a final result.

## `min`

`min → {1, 2, 3, 4}`

`min` must coordinate several dimensions:

- transform the complete input behavior into a derived result;
- select the condition or values contributing to the final result;
- remember the accumulated evidence required for the final result;
- combine accumulated evidence or values into a final result.

## `reduce`

`reduce → {1, 3, 4, 7}`

`reduce` must coordinate several dimensions:

- transform the complete input behavior into a derived result;
- remember the accumulated evidence required for the final result;
- combine accumulated evidence or values into a final result;
- process accumulated values in incoming-value order.
