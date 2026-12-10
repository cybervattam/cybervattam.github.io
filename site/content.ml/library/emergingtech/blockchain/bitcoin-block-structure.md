---
title: 'ബിറ്റ്കോയിൻ ബ്ലോക്ക് ഘടന'
date: 2022-08-15
draft: false
weight: 4
tags: ["ഉയരുന്ന സാങ്കേതികവിദ്യകൾ","ബ്ളോക്ക്ചെയിൻ"]
---

### <img src="/images/shared/logos/bitcoin-logo.svg" width=10% alt="ബിറ്റ്കോയിൻ ബ്ലോക്ക് ഘടന" loading="lazy"> ബിറ്റ്കോയിൻ ബ്ലോക്ക്ചെയിനിലെ ബ്ലോക്ക് ഘടന

<br>

* ബ്ലോക്ക് ഹെഡർ (80 ബൈറ്റ് ദൈർഘ്യമുള്ള സീരിയലൈസ് ചെയ്ത ഘടന)
    - പതിപ്പ് - നിലവിലെ ബ്ലോക്ക് ഫോർമാറ്റിന്റെ പതിപ്പ് (4 ബൈറ്റ്)
    - മുമ്പത്തെ ബ്ലോക്കിന്റെ ഹാഷ് (32 ബൈറ്റ്)
    - ഡാറ്റാ ഹാഷ്, അല്ലെങ്കിൽ മെർക്കിൾ ട്രീ റൂട്ട് ഹാഷ് (32 ബൈറ്റ്)
    - ടൈംസ്റ്റാമ്പ് (4 ബൈറ്റ്)
    - നിലവിലെ ഡിഫിക്കൾട്ടി ടാർഗറ്റ് (4 ബൈറ്റ്)
    - നോൺസ് (4 ബൈറ്റ്)
* ബ്ലോക്ക് ഡാറ്റ
    - ഇടപാട് കൗണ്ടർ
    - ഇടപാടുകൾ #1, #2, #3, ..., #n

<img src="/images/en/emergingtech/blockchain/blockchain-bitcoin-block-structure.png" width=50% alt="ബിറ്റ്കോയിൻ ബ്ലോക്ക് ഘടന" loading="lazy">
<br>
<br>

### മാതൃകാ ബിറ്റ്കോയിൻ ബ്ലോക്ക്ചെയിൻ

<br>
<br>
<img src="/images/en/emergingtech/blockchain/blockchain-bitcoin-sample-blocks.png" width=50% alt="ബിറ്റ്കോയിൻ ബ്ലോക്ക് ഘടന" loading="lazy">

{{< box type="note" title="ഇത് പരീക്ഷിക്കൂ" >}}
[Anders Brownworth’s Blockchain Demo](https://andersbrownworth.com/blockchain/blockchain)

ആദ്യത്തെ ഏതെങ്കിലും ബ്ലോക്കിലെ **Data** മാറ്റുക. മാറ്റത്തിനു മുമ്പും ശേഷവുമുള്ള ഹാഷുകൾ താരതമ്യം ചെയ്യുക. തുടർന്നുള്ള ബ്ലോക്കുകൾക്ക് എന്ത് സംഭവിക്കുന്നുവെന്ന് നിരീക്ഷിക്കുക.
{{< /box >}}
