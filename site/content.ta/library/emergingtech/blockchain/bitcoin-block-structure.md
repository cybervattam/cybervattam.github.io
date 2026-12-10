---
title: 'பிட்காயின் கட்டச்சங்கிலி கட்டத்தின் உறுப்புகள்'
date: 2022-08-15
draft: false
weight: 4
tags: ["நவீனத் தொழில்நுட்பங்கள்","கட்டச்சங்கிலி"]
---

### <img src="/images/shared/logos/bitcoin-logo.svg" width=10% alt="பிட்காயின் கட்டச்சங்கிலி கட்டத்தின் உறுப்புகள்" loading="lazy"> கட்டச்சங்கிலி கட்டத்தின் உறுப்புகள் / Block Structure in Bitcoin blockchain

<br>

* கட்டத்தின் தலைப்பு (Block Header) (80 பைட் நீளம் கொண்ட வரிசைபடுத்தப்பட்ட வடிவம்)
    - பதிப்பு – தற்போதைய கட்ட உருவத்தின் பதிப்பு (4 பைட் நீளம்) 
    - முந்தைய கட்டத்தின் குறுக்க மதிப்பு (32 பைட் நீளம்)
    - தரவுக் குறுக்க மதிப்பு (மெர்கல் மர வேரின் குறுக்க மதிப்பு) (32 பைட் நீளம்)
    - நேர முத்திரை (4 பைட் நீளம்)
    - தற்போதைய கடின அளவு (4 பைட் நீளம்)
    - ஒரேமுறை எண் (4 பைட் நீளம்)
* கட்டத்தின் தரவு (Block Data)
    - பரிவர்த்தனை எண்ணி (Transaction Counter)
    - பரிவர்த்தனைகள் #1, #2, #3, ... ,#n

<img src="/images/ta/emergingtech/blockchain/blockchain-bitcoin-block-structure-ta.svg" width=50% alt="பிட்காயின் கட்டச்சங்கிலி கட்டத்தின் உறுப்புகள்" loading="lazy">
<br>
<br>

### பிட்காயின் கட்டச்சங்கிலி உதாரணம் / Sample Bitcoin blockchain

<br>
<br>
<img src="/images/ta/emergingtech/blockchain/blockchain-bitcoin-chain-sample-ta.svg" width=50% alt="பிட்காயின் கட்டச்சங்கிலி கட்டத்தின் உறுப்புகள்" loading="lazy">

{{< box type="note" title="இதை முயன்று பாருங்கள்" >}}
[Anders Brownworth’s Blockchain Demo](https://andersbrownworth.com/blockchain/blockchain)

தொடக்கத்தில் உள்ள ஒரு தொகுதியின் **Data** புலத்தை மாற்றுங்கள். மாற்றத்துக்கு முன்னும் பின்னும் அதன் ஹாஷை ஒப்பிட்டு, அடுத்தடுத்த தொகுதிகளுக்கு என்ன நடக்கிறது என்பதைக் கவனியுங்கள்.
{{< /box >}}
