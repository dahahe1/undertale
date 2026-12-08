# UNDERTALE (jsDelivr mirror)

A copy of [https://github.com/Wigdos-Inc/Undertale-HTML](https://github.com/Wigdos-Inc/Undertale-HTML) arranged so jsDelivr will serve it.

jsDelivr refuses a GitHub commit holding more than 50 MB and any file over
20 MB, so every tag `sNN` here is an orphan commit under 50 MB, and bigger
files are split into `name~NN` pieces. `jsd-bridge.js` in the home commit
(`s00`) maps every request of the game back to the commit that holds it.

The page to play is `entry` in [result.json](result.json). To rebuild after the
source changes, run the **Mirror for jsDelivr** workflow from the Actions tab.
