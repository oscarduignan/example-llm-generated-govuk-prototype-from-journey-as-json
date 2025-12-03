# Used an LLM to generate a prototype from a json description of a user journey using gov.uk prototype kit

> [!NOTE]  
> *Outcome:* Achieved a pretty good result where I didn't provide it any extra context / skills about prototypes of design system libraries / components

Steps I took:

1. Got a json representation of a journey
    ```json
    {
      "journey-name": "Report technical problem successfully",
      "steps-in-journey": [
        {
          "url-of-page": "https://www.tax.service.gov.uk/contact/report-technical-problem?service=pay",
          "title-of-page": "Describe technical problem",
          "aria-snapshot-of-page": "- link \"Skip to main content\":\n  - /url: \"#main-content\"\n- banner:\n  - link \"GOV.UK\":\n    - /url: https://www.gov.uk\n    - img \"GOV.UK\"\n  - paragraph: HM Revenue & Customs\n- navigation \"Language switcher\":\n  - list:\n    - listitem: English\n    - listitem:\n      - link \"Newid yr iaith i’r Gymraeg\":\n        - /url: /contact/hmrc-frontend/language/cy\n- main:\n  - heading \"Get help with a technical problem\" [level=1]\n  - paragraph: Only use this form to report technical problems.\n  - paragraph: Do not include any personal or financial information. For example, your National Insurance or credit card numbers.\n  - text: Full name\n  - textbox \"Full name\"\n  - text: Email address\n  - textbox \"Email address\"\n  - text: What were you doing?\n  - textbox \"What were you doing?\"\n  - text: You can enter up to 1000 characters You have 1,000 characters remaining What do you need help with?\n  - textbox \"What do you need help with?\"\n  - text: You can enter up to 1000 characters You have 1,000 characters remaining\n  - button \"Send\"\n- contentinfo:\n  - heading \"Support links\" [level=2]\n  - list:\n    - listitem:\n      - link \"Cookies\":\n        - /url: /help/cookies\n    - listitem:\n      - link \"Privacy policy\":\n        - /url: /help/privacy\n    - listitem:\n      - link \"Terms and conditions\":\n        - /url: /help/terms-and-conditions\n    - listitem:\n      - link \"Help using GOV.UK\":\n        - /url: https://www.gov.uk/help\n    - listitem:\n      - link \"Contact\":\n        - /url: https://www.gov.uk/government/organisations/hm-revenue-customs/contact\n    - listitem:\n      - link \"Rhestr o Wasanaethau Cymraeg\":\n        - /url: https://www.gov.uk/cymraeg\n  - text: All content is available under the\n  - link \"Open Government Licence v3.0\":\n    - /url: https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/\n  - text: \", except where otherwise stated\"\n  - link \"© Crown copyright\":\n    - /url: https://www.nationalarchives.gov.uk/information-management/re-using-public-sector-information/uk-government-licensing-framework/crown-copyright/",
          "form-fields-with-errors": [],
          "form-field-error-messages": []
        },
        {
          "url-of-page": "https://www.tax.service.gov.uk/contact/report-technical-problem/thanks",
          "title-of-page": "Confirmation page",
          "aria-snapshot-of-page": "- link \"Skip to main content\":\n  - /url: \"#main-content\"\n- banner:\n  - link \"GOV.UK\":\n    - /url: https://www.gov.uk\n    - img \"GOV.UK\"\n  - paragraph: HM Revenue & Customs\n- navigation \"Language switcher\":\n  - list:\n    - listitem: English\n    - listitem:\n      - link \"Newid yr iaith i’r Gymraeg\":\n        - /url: /contact/hmrc-frontend/language/cy\n- main:\n  - heading \"We have received your technical problem report\" [level=1]\n  - paragraph: We will send a confirmation email to the email address you provided.\n  - heading \"What happens next\" [level=2]\n  - paragraph: Someone will email you back within 2 working days with the next steps.\n- contentinfo:\n  - heading \"Support links\" [level=2]\n  - list:\n    - listitem:\n      - link \"Cookies\":\n        - /url: /help/cookies\n    - listitem:\n      - link \"Privacy policy\":\n        - /url: /help/privacy\n    - listitem:\n      - link \"Terms and conditions\":\n        - /url: /help/terms-and-conditions\n    - listitem:\n      - link \"Help using GOV.UK\":\n        - /url: https://www.gov.uk/help\n    - listitem:\n      - link \"Contact\":\n        - /url: https://www.gov.uk/government/organisations/hm-revenue-customs/contact\n    - listitem:\n      - link \"Rhestr o Wasanaethau Cymraeg\":\n        - /url: https://www.gov.uk/cymraeg\n  - text: All content is available under the\n  - link \"Open Government Licence v3.0\":\n    - /url: https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/\n  - text: \", except where otherwise stated\"\n  - link \"© Crown copyright\":\n    - /url: https://www.nationalarchives.gov.uk/information-management/re-using-public-sector-information/uk-government-licensing-framework/crown-copyright/",
          "form-fields-with-errors": [],
          "form-field-error-messages": []
        }
      ]
    }
    ```
2. Created a new prototype
    ```
    mkdir example-prototype
    cd example-prototype
    npx govuk-prototype-kit@latest create
    ```
3. Started claude code session
    ```
    claude
    ```
4. Asked it `read app/` and `read package.json`
5. Asked it `can you implement govuk design system style pages in the this prototype for the following journey` and pasted in the journey json
6. Approved the changes
7. Started the prototype
    ```
    npm run dev
    ```
8. Compared what we got in browser with the real service
   * What we got: ![img.png](img.png)
     * What real page looks like: ![img_1.png](img_1.png)
     * prototype is missing hmrc banner and language switcher
     * fields are a bit wider (because that's custom styling we have not in inputs)
     * otherwise it's pretty much what we have
   * What we got: ![img_2.png](img_2.png)
     * What real page looks like: ![img_3.png](img_3.png)
9. Inspected the prototype code, and found nothing problematic
    ![img_4.png](img_4.png)

and then I started
