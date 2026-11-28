# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: downloadfile.spec.js >> how to downlaod file 
- Location: tests\downloadfile.spec.js:4:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: page.waitForEvent: Test timeout of 30000ms exceeded.
=========================== logs ===========================
waiting for event "download"
============================================================
```

# Page snapshot

```yaml
- generic [ref=e2]:
  - generic:
    - banner [ref=e3]:
      - generic [ref=e5]:
        - paragraph [ref=e8]:
          - img "Ticker" [ref=e10]
          - generic [ref=e11]:
            - strong
            - text: IMPORTANT ALERT ! Beware of Fake AMC App, Online Impersonation & Scam WhatsApp Groups.
        - img "Ticker Close" [ref=e13] [cursor=pointer]
      - generic [ref=e14]:
        - generic [ref=e15]:
          - link "ABC Home" [ref=e17] [cursor=pointer]:
            - /url: https://www.adityabirlacapital.com/?lob=true
            - img [ref=e18]
            - text: ABC Home
            - emphasis [ref=e20]:
              - img [ref=e21]
          - link "ABC Solution" [ref=e24] [cursor=pointer]:
            - /url: ""
            - text: ABC Solution
            - emphasis [ref=e25]:
              - img [ref=e26]
          - link "1800-270-7000" [ref=e28] [cursor=pointer]:
            - /url: tel:1800-270-7000
            - img [ref=e29]
            - text: 1800-270-7000
        - generic [ref=e30]:
          - link "ABC_logo" [ref=e31] [cursor=pointer]:
            - /url: https://mutualfund.adityabirlacapital.com/
            - img "ABC_logo" [ref=e32]
          - generic [ref=e33]:
            - list [ref=e35]:
              - listitem [ref=e36]:
                - link "Our Products" [ref=e37] [cursor=pointer]:
                  - /url: ""
                  - text: Our Products
              - listitem [ref=e38]:
                - link "Self Care" [ref=e39] [cursor=pointer]:
                  - /url: ""
                  - text: Self Care
              - listitem [ref=e40]:
                - link "Downloads" [ref=e41] [cursor=pointer]:
                  - /url: ""
                  - text: Downloads
              - listitem [ref=e42]:
                - link "Learnings" [ref=e43] [cursor=pointer]:
                  - /url: ""
                  - text: Learnings
              - listitem [ref=e44]:
                - link "About Us" [ref=e45] [cursor=pointer]:
                  - /url: ""
                  - text: About Us
              - listitem [ref=e46]:
                - link "More" [ref=e47] [cursor=pointer]:
                  - /url: ""
                  - text: More
            - list [ref=e49]:
              - listitem [ref=e50]:
                - link "Invest with Us" [ref=e51] [cursor=pointer]:
                  - /url: ""
                  - text: Invest with Us
              - listitem [ref=e52]:
                - link "KYC Corner" [ref=e53] [cursor=pointer]:
                  - /url: ""
                  - text: KYC Corner
              - listitem [ref=e54]:
                - link "Login" [ref=e55] [cursor=pointer]:
                  - /url: https://mutualfund.adityabirlacapital.com/portal/investor/login?null=
        - paragraph [ref=e57]: Aditya Birla Sun Life AMC Limited
    - text:    
  - generic [ref=e58]:
    - generic [ref=e61]:
      - generic [ref=e62]:
        - heading "ABSL Flexi Cap Fund" [level=1] [ref=e63]:
          - text: ABSL
          - generic [ref=e64]: Flexi Cap Fund
        - button [ref=e65] [cursor=pointer]:
          - generic [ref=e66]: 
      - button "Invest Now" [ref=e69] [cursor=pointer]
    - generic [ref=e73]:
      - generic [ref=e74]:
        - generic [ref=e75]: Equity
        - generic [ref=e76]: Flexi Cap
        - combobox [ref=e78]:
          - option "Regular - Growth" [selected]
          - option "Direct - Growth"
      - paragraph [ref=e80]: An open ended dynamic equity scheme investing across large cap, mid cap, small cap stocks
      - generic [ref=e85]:
        - generic [ref=e89]:
          - generic [ref=e90]:
            - generic [ref=e91]:
              - generic [ref=e92]:
                - generic [ref=e93]:
                  - heading [level=3]
                - text: AUM (In crores)
              - generic [ref=e95]:
                - generic [ref=e96]:
                  - heading [level=3]
                - generic [ref=e97]: NAV
            - generic [ref=e99]:
              - generic [ref=e100]:
                - generic [ref=e101]:
                  - heading [level=3]
                - text: 1 Year
              - generic [ref=e103]:
                - generic [ref=e104]:
                  - heading [level=3]
                - text: 3 Year
              - generic [ref=e106]:
                - generic [ref=e107]:
                  - heading [level=3]
                - text: 5 Year
              - generic [ref=e109]:
                - generic [ref=e110]:
                  - heading [level=3]
                - text: Since Inception
          - generic [ref=e112]:
            - generic [ref=e113]:
              - generic [ref=e114]: "V/S :"
              - combobox [ref=e115]:
                - option "NIFTY 500 TRI" [selected]
            - generic [ref=e117]:
              - button "Since Inception" [ref=e118] [cursor=pointer]
              - generic [ref=e119]:
                - button "1M" [ref=e120] [cursor=pointer]
                - button "3M" [ref=e121] [cursor=pointer]
                - button "6M" [ref=e122] [cursor=pointer]
                - button "1Y" [ref=e123] [cursor=pointer]
                - button "3Y" [ref=e124] [cursor=pointer]
                - button "5Y" [ref=e125] [cursor=pointer]
                - button "10Y" [ref=e126] [cursor=pointer]
        - generic [ref=e131]:
          - heading "Aditya Birla Sun Life Flexi Cap Fund" [level=3] [ref=e133]
          - generic [ref=e134]:
            - generic [ref=e135]: SIP Amount
            - generic [ref=e136]:
              - generic [ref=e137]:
                - generic: ₹
                - textbox "0" [ref=e138]
              - text: Min . ₹ 100
            - separator [ref=e139]
            - generic [ref=e140]: Lumpsum Amount
            - generic [ref=e141]:
              - generic [ref=e142]:
                - generic: ₹
                - textbox "0" [ref=e143]
              - text: Min. ₹ 100
            - button "Invest Now" [ref=e145] [cursor=pointer]
      - button "Read Scheme Disclaimers >" [ref=e147] [cursor=pointer]
```

# Test source

```ts
  1  | var{test} = require('@playwright/test');
  2  | 
  3  | 
  4  | test("how to downlaod file " , async function({page}){
  5  | 
  6  |     await page.goto("https://practice.expandtesting.com/download");
  7  | 
  8  | 
  9  | 
  10 |     await page.locator("//a[@data-testid='1790536820438_playwright-showcase.txt']").click();
> 11 |     const downloadPromise = page.waitForEvent('download');
     |                                  ^ Error: page.waitForEvent: Test timeout of 30000ms exceeded.
  12 | 
  13 |  
  14 | 
  15 | const download = await downloadPromise;
  16 | 
  17 | await download.saveAs('./downloads/myfile.pdf');
  18 | 
  19 | 
  20 | 
  21 |    
  22 | 
  23 | })
```