# Fastest Nested JSON Flattener to Dotted CSV

[![make.fun bounty](https://make.fun/badge/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce.svg)](https://make.fun/bounty/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce)
[![rank](https://make.fun/badge/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce/denbisa/nested-json-flattener/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce)
[![reward](https://make.fun/badge/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce/denbisa/nested-json-flattener/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce)

Entry for the [make.fun](https://make.fun) contest
[Fastest Nested JSON Flattener to Dotted CSV](https://make.fun/bounty/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce):
pure Node, standard library only, zero dependencies.

## Approach

`main.ts` parses the input array once with the native JSON parser, then
flattens each row recursively, interning dotted column names in a
null-prototype dictionary. Cells are converted and CSV-escaped exactly
once, during that single walk. After sorting the column names in
JavaScript's default string order, each sparse row is emitted by sorting
its few packed (column, position) pairs and filling the gaps with
repeated commas, so wide sparse tables never materialize a full
row array. The whole table is joined once and written in one call.
