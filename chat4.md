{
  "responderUsername": "GitHub Copilot",
  "initialLocation": "panel",
  "requests": [
    {
      "requestId": "request_4a63fea8-32c7-4e8c-9cfa-23968a170e7c",
      "message": {
        "parts": [
          {
            "range": {
              "start": 0,
              "endExclusive": 335
            },
            "editorRange": {
              "startLineNumber": 1,
              "startColumn": 1,
              "endLineNumber": 1,
              "endColumn": 336
            },
            "text": "Please change the language of the site to English: set the html lang attribute to \"en\" and translate the existing navigation, buttons, and footer text. Also fix my name: it should be \"Duyghu Asgarzade\", not \"Duygu Asgarzade\". For the hero paragraph, leave a short placeholder like \"[Short intro]\" because I will write that text myself.",
            "kind": "text"
          }
        ],
        "text": "Please change the language of the site to English: set the html lang attribute to \"en\" and translate the existing navigation, buttons, and footer text. Also fix my name: it should be \"Duyghu Asgarzade\", not \"Duygu Asgarzade\". For the hero paragraph, leave a short placeholder like \"[Short intro]\" because I will write that text myself."
      },
      "variableData": {
        "variables": []
      },
      "response": [
        {
          "kind": "autoModeResolution",
          "resolved": {
            "id": "mai-code-2-flash",
            "name": "mai-code-2-flash",
            "reason": "Copilot Fusion selected MAI Code 2 Flash because it was the best choice out of the models available in your plan."
          },
          "fusion": true
        },
        {
          "value": "I’ll inspect the HTML and scripts, then update only the visible text and name while preserving the existing layout.",
          "isTrusted": false,
          "supportThemeIcons": false,
          "supportHtml": false
        },
        {
          "kind": "toolInvocationSerialized",
          "invocationMessage": {
            "value": "Read [](file:///c%3A/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/index.html)",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "pastTenseMessage": {
            "value": "Read [](file:///c%3A/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/index.html)",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "isConfirmed": {
            "type": 1
          },
          "isComplete": true,
          "source": {
            "type": "internal",
            "label": "Built-In"
          },
          "resultDetails": {
            "input": "{\n  \"path\": \"C:\\\\Users\\\\duygu\\\\OneDrive\\\\Dokumente\\\\duyghuasgarzade.github.io\\\\index.html\"\n}",
            "inputLanguage": "json",
            "output": [
              {
                "type": "embed",
                "value": "\ndiff --git a/C:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/index.html b/C:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/index.html\nindex 0000000..0000000 100644\n--- a/C:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/index.html\n+++ b/C:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/index.html\n@@ -1,73 +1,73 @@\n <!DOCTYPE html>\n <html lang=\"en\">\n <head>\n   <meta charset=\"UTF-8\">\n   <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n   <meta name=\"description\" content=\"Duyghu Asgarzade's SITE 1101 personal portfolio.\">\n   <title>Duyghu Asgarzade | Portfolio</title>\n   <link rel=\"stylesheet\" href=\"css/style.css\">\n   <script src=\"js/main.js\" defer></script>\n </head>\n <body>\n   <a class=\"skip-link\" href=\"#main\">Skip to main content</a>\n \n   <header class=\"site-header\">\n     <nav class=\"navigation container\" aria-label=\"Main navigation\">\n       <a class=\"brand\" href=\"index.html\" aria-label=\"Duyghu Asgarzade — home\">DA<span>.</span></a>\n       <button class=\"menu-toggle\" type=\"button\" aria-expanded=\"false\" aria-controls=\"primary-menu\">\n         <span class=\"menu-toggle-label\">Open menu</span>\n         <span class=\"menu-toggle-icon\" aria-hidden=\"true\"></span>\n       </button>\n       <ul class=\"nav-links\" id=\"primary-menu\">\n         <li><a href=\"index.html\" aria-current=\"page\">Home</a></li>\n         <li><a href=\"about.html\">About</a></li>\n         <li><a href=\"projects.html\">Projects</a></li>\n       </ul>\n     </nav>\n   </header>\n \n   <main id=\"main\">\n     <section class=\"hero container\" aria-labelledby=\"hero-title\">\n       <div class=\"hero-content\">\n         <p class=\"eyebrow\"><span class=\"status-dot\" aria-hidden=\"true\"></span> SITE 1101 · Personal Portfolio</p>\n         <h1 id=\"hero-title\">Hi, I'm <span>Duyghu Asgarzade.</span></h1>\n         <p class=\"hero-description\">[Short intro]</p>\n         <div class=\"hero-actions\">\n           <a class=\"button button-primary\" href=\"projects.html\">View my projects <span aria-hidden=\"true\">↗</span></a>\n           <a class=\"text-link\" href=\"about.html\">About me <span aria-hidden=\"true\">→</span></a>\n         </div>\n       </div>\n       <div class=\"hero-art\" aria-hidden=\"true\">\n         <div class=\"orbit orbit-one\"></div>\n         <div class=\"orbit orbit-two\"></div>\n         <div class=\"hero-monogram\">DA</div>\n         <span class=\"art-label art-label-top\">Learn · Create</span>\n         <span class=\"art-label art-label-bottom\">HTML / CSS / JS</span>\n         <span class=\"spark spark-one\">✳</span>\n         <span class=\"spark spark-two\">✦</span>\n       </div>\n     </section>\n \n     <section class=\"intro container\" aria-label=\"About this portfolio\">\n       <span class=\"intro-number\">01 / HOME</span>\n       <p>From simple ideas to meaningful digital experiences — this portfolio captures my <span>learning journey</span>.</p>\n       <span class=\"intro-arrow\" aria-hidden=\"true\">↓</span>\n     </section>\n   </main>\n \n   <footer class=\"site-footer\">\n     <div class=\"footer-content container\">\n       <p>© <span id=\"current-year\">2026</span> Duyghu Asgarzade <span class=\"footer-separator\">·</span> SITE 1101</p>\n       <a class=\"github-link\" href=\"https://github.com/duyghuasgarzade.github.io\" target=\"_blank\" rel=\"noopener noreferrer\">\n         <svg class=\"github-icon\" viewBox=\"0 0 24 24\" role=\"img\" aria-labelledby=\"github-title\">\n           <title id=\"github-title\">GitHub</title>\n           <path fill=\"currentColor\" d=\"M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.08c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.24-1.62-1.24-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 1.7 2.62 1.21 3.26.92.1-.72.39-1.21.71-1.49-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.11-1.45 3.04-1.15 3.04-1.15.61 1.54.23 2.68.12 2.96.71.78 1.14 1.78 1.14 3.01 0 4.29-2.61 5.23-5.1 5.5.4.35.76 1.03.76 2.08v3.05c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z\"/>\n         </svg>\n         <span>GitHub</span>\n         <span class=\"external-arrow\" aria-hidden=\"true\">↗</span>\n       </a>\n     </div>\n   </footer>\n </body>\n </html>\n \n",
                "isText": true,
                "mimeType": "text/plain"
              }
            ],
            "isError": false
          },
          "toolCallId": "call_fBRM8dNZNFL48yOsxIOC2Ylk",
          "toolId": "view",
          "summary": {
            "kind": "read",
            "resources": [
              {
                "uri": {
                  "$mid": 1,
                  "path": "/C:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/index.html",
                  "scheme": "file"
                }
              }
            ]
          },
          "startedAt": 1796822447617,
          "completedAt": 1796822447818
        },
        {
          "kind": "toolInvocationSerialized",
          "invocationMessage": {
            "value": "Read [](file:///c%3A/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/js/main.js)",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "pastTenseMessage": {
            "value": "Read [](file:///c%3A/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/js/main.js)",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "isConfirmed": {
            "type": 1
          },
          "isComplete": true,
          "source": {
            "type": "internal",
            "label": "Built-In"
          },
          "resultDetails": {
            "input": "{\n  \"path\": \"C:\\\\Users\\\\duygu\\\\OneDrive\\\\Dokumente\\\\duyghuasgarzade.github.io\\\\js\\\\main.js\"\n}",
            "inputLanguage": "json",
            "output": [
              {
                "type": "embed",
                "value": "\ndiff --git a/C:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/js/main.js b/C:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/js/main.js\nindex 0000000..0000000 100644\n--- a/C:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/js/main.js\n+++ b/C:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/js/main.js\n@@ -1,19 +1,19 @@\n const menuToggle = document.querySelector(\".menu-toggle\");\n const primaryMenu = document.querySelector(\"#primary-menu\");\n const currentYear = document.querySelector(\"#current-year\");\n \n if (menuToggle && primaryMenu) {\n   menuToggle.addEventListener(\"click\", () => {\n     const isExpanded = menuToggle.getAttribute(\"aria-expanded\") === \"true\";\n     menuToggle.setAttribute(\"aria-expanded\", String(!isExpanded));\n     menuToggle.querySelector(\".menu-toggle-label\").textContent = isExpanded\n       ? \"Open menu\"\n       : \"Close menu\";\n     primaryMenu.classList.toggle(\"is-open\", !isExpanded);\n   });\n }\n \n if (currentYear) {\n   currentYear.textContent = String(new Date().getFullYear());\n }\n \n",
                "isText": true,
                "mimeType": "text/plain"
              }
            ],
            "isError": false
          },
          "toolCallId": "call_0YQYtWT2CJahf07sbObBuJ4y",
          "toolId": "view",
          "summary": {
            "kind": "read",
            "resources": [
              {
                "uri": {
                  "$mid": 1,
                  "path": "/C:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/js/main.js",
                  "scheme": "file"
                }
              }
            ]
          },
          "startedAt": 1796822447648,
          "completedAt": 1796822447826
        },
        {
          "kind": "toolInvocationSerialized",
          "invocationMessage": {
            "value": "Read [](file:///c%3A/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/README.md)",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "pastTenseMessage": {
            "value": "Read [](file:///c%3A/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/README.md)",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "isConfirmed": {
            "type": 1
          },
          "isComplete": true,
          "source": {
            "type": "internal",
            "label": "Built-In"
          },
          "resultDetails": {
            "input": "{\n  \"path\": \"C:\\\\Users\\\\duygu\\\\OneDrive\\\\Dokumente\\\\duyghuasgarzade.github.io\\\\README.md\"\n}",
            "inputLanguage": "json",
            "output": [
              {
                "type": "embed",
                "value": "\ndiff --git a/C:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/README.md b/C:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/README.md\nindex 0000000..0000000 100644\n--- a/C:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/README.md\n+++ b/C:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/README.md\n@@ -1,1 +1,1 @@\n # duyghuasgarzade.github.io\n",
                "isText": true,
                "mimeType": "text/plain"
              }
            ],
            "isError": false
          },
          "toolCallId": "call_N3uBJlS8yxRjPJlNRNtl0cxv",
          "toolId": "view",
          "summary": {
            "kind": "read",
            "resources": [
              {
                "uri": {
                  "$mid": 1,
                  "path": "/C:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/README.md",
                  "scheme": "file"
                }
              }
            ]
          },
          "startedAt": 1796822447651,
          "completedAt": 1796822447843
        },
        {
          "kind": "toolInvocationSerialized",
          "invocationMessage": {
            "value": "Read [](file:///c%3A/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io)",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "pastTenseMessage": {
            "value": "Find files matching `*.html`",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "isConfirmed": {
            "type": 1
          },
          "isComplete": true,
          "source": {
            "type": "internal",
            "label": "Built-In"
          },
          "toolSpecificData": {
            "kind": "search"
          },
          "toolCallId": "call_5yeoQNLVgsFPV5aEV9dZjyRP",
          "toolId": "glob",
          "summary": {
            "kind": "search",
            "queries": [
              "*.html"
            ],
            "searchKind": "files"
          },
          "startedAt": 1796822452184,
          "completedAt": 1796822452638
        },
        {
          "kind": "toolInvocationSerialized",
          "invocationMessage": {
            "value": "Read [](file:///c%3A/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io)",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "pastTenseMessage": {
            "value": "Search for `Duygu|Duyghu|Azərbaycan|Azərbaycanca|menu|Haqqında|Layihələr|Ana səhifə|Əsas|Aç`",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "isConfirmed": {
            "type": 1
          },
          "isComplete": true,
          "source": {
            "type": "internal",
            "label": "Built-In"
          },
          "toolSpecificData": {
            "kind": "search"
          },
          "toolCallId": "call_jlprdaHDifZvBCVT3oWz7akN",
          "toolId": "rg",
          "summary": {
            "kind": "search",
            "queries": [
              "Duygu|Duyghu|Azərbaycan|Azərbaycanca|menu|Haqqında|Layihələr|Ana səhifə|Əsas|Aç"
            ],
            "searchKind": "text"
          },
          "startedAt": 1796822452245,
          "completedAt": 1796822452661
        },
        {
          "kind": "thinking",
          "id": "5db97c41-85fc-442c-933d-fd534730abea",
          "value": "**Verifying changes in git**\n\nI see that the task seems complete, but I might want to check the git status to ensure there are no changes I missed. It could be that the task requires modifications, but the snapshot reflects changes from a previous session. The user requested a change, so I’ll need to verify the git diff or status, and also check the footers in the title. Plus, I should double-check the JS node syntax too.",
          "reasoningTimingSource": "provider",
          "reasoningStartedAt": 1796822455575,
          "reasoningDurationMs": 1479,
          "generatedTitle": "Verifying changes in git"
        },
        {
          "kind": "toolInvocationSerialized",
          "invocationMessage": {
            "value": "Running `git --no-pager diff --stat; git --no-pager diff -- index.html js/main.js`",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "isConfirmed": {
            "type": 1
          },
          "isComplete": true,
          "source": {
            "type": "internal",
            "label": "Built-In"
          },
          "toolSpecificData": {
            "kind": "terminal",
            "commandLine": {
              "original": "git --no-pager diff --stat; git --no-pager diff -- index.html js/main.js"
            },
            "editable": false,
            "intention": "Check existing English-site changes",
            "language": "shellscript",
            "terminalToolSessionId": "{\"terminal\":\"agenthost-terminal://shell/5327a6bb-8a5d-4614-82eb-4bfab2b1537f/call_ZfS467n4uwriZpr6teF1b4iu?%7B%22storage%22%3A%22ahp-session%3A%2F5327a6bb-8a5d-4614-82eb-4bfab2b1537f%22%2C%22session%22%3A%22ahp-session%3A%2F5327a6bb-8a5d-4614-82eb-4bfab2b1537f%22%2C%22chat%22%3A%22ahp-chat%3A%2F0d96e351-afad-4de1-9785-c2622fc9dea3%22%2C%22toolCallId%22%3A%22call_ZfS467n4uwriZpr6teF1b4iu%22%7D\",\"session\":\"ahp-session:/5327a6bb-8a5d-4614-82eb-4bfab2b1537f\"}",
            "terminalCommandUri": {
              "$mid": 1,
              "path": "/5327a6bb-8a5d-4614-82eb-4bfab2b1537f/call_ZfS467n4uwriZpr6teF1b4iu",
              "scheme": "agenthost-terminal",
              "authority": "shell",
              "query": "{\"storage\":\"ahp-session:/5327a6bb-8a5d-4614-82eb-4bfab2b1537f\",\"session\":\"ahp-session:/5327a6bb-8a5d-4614-82eb-4bfab2b1537f\",\"chat\":\"ahp-chat:/0d96e351-afad-4de1-9785-c2622fc9dea3\",\"toolCallId\":\"call_ZfS467n4uwriZpr6teF1b4iu\"}"
            },
            "isPty": false,
            "terminalCommandOutput": {
              "text": " index.html | 43 ++++++++++++++++++++-----------------------\r\n js/main.js |  4 ++--\r\n 2 files changed, 22 insertions(+), 25 deletions(-)\r\ndiff --git a/index.html b/index.html\r\nindex 3075be2..e2fc741 100644\r\n--- a/index.html\r\n+++ b/index.html\r\n@@ -1,27 +1,27 @@\r\n <!DOCTYPE html>\r\n-<html lang=\"az\">\r\n+<html lang=\"en\">\r\n <head>\r\n   <meta charset=\"UTF-8\">\r\n   <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\r\n-  <meta name=\"description\" content=\"Duygu Asgarzadenin SITE 1101 şəxsi portfolio saytı.\">\r\n-  <title>Duygu Asgarzade | Portfolio</title>\r\n+  <meta name=\"description\" content=\"Duyghu Asgarzade's SITE 1101 personal portfolio.\">\r\n+  <title>Duyghu Asgarzade | Portfolio</title>\r\n   <link rel=\"stylesheet\" href=\"css/style.css\">\r\n   <script src=\"js/main.js\" defer></script>\r\n </head>\r\n <body>\r\n-  <a class=\"skip-link\" href=\"#main\">Əsas məzmuna keç</a>\r\n+  <a class=\"skip-link\" href=\"#main\">Skip to main content</a>\r\n \r\n   <header class=\"site-header\">\r\n-    <nav class=\"navigation container\" aria-label=\"Əsas naviqasiya\">\r\n-      <a class=\"brand\" href=\"index.html\" aria-label=\"Duygu Asgarzade — ana səhifə\">DA<span>.</span></a>\r\n+    <nav class=\"navigation container\" aria-label=\"Main navigation\">\r\n+      <a class=\"brand\" href=\"index.html\" aria-label=\"Duyghu Asgarzade — home\">DA<span>.</span></a>\r\n       <button class=\"menu-toggle\" type=\"button\" aria-expanded=\"false\" aria-controls=\"primary-menu\">\r\n-        <span class=\"menu-toggle-label\">Menyunu aç</span>\r\n+        <span class=\"menu-toggle-label\">Open menu</span>\r\n         <span class=\"menu-toggle-icon\" aria-hidden=\"true\"></span>\r\n       </button>\r\n       <ul class=\"nav-links\" id=\"primary-menu\">\r\n-        <li><a href=\"index.html\" aria-current=\"page\">Ana səhifə</a></li>\r\n-        <li><a href=\"about.html\">Haqqımda</a></li>\r\n-        <li><a href=\"projects.html\">Layihələr</a></li>\r\n+        <li><a href=\"index.html\" aria-current=\"page\">Home</a></li>\r\n+        <li><a href=\"about.html\">About</a></li>\r\n+        <li><a href=\"projects.html\">Projects</a></li>\r\n       </ul>\r\n     </nav>\r\n   </header>\r\n@@ -29,38 +29,35 @@\r\n   <main id=\"main\">\r\n     <section class=\"hero container\" aria-labelledby=\"hero-title\">\r\n       <div class=\"hero-content\">\r\n-        <p class=\"eyebrow\"><span class=\"status-dot\" aria-hidden=\"true\"></span> SITE 1101 · Şəxsi portfolio</p>\r\n-        <h1 id=\"hero-title\">Salam, mən <span>Duygu Asgarzade.</span></h1>\r\n-        <p class=\"hero-description\">\r\n-          Bu, öyrəndiklərimi, yaratdığım layihələri və veb inkişafı sahəsindəki səyahətimi\r\n-          paylaşdığım şəxsi portfolio saytımın başlanğıcıdır.\r\n-        </p>\r\n+        <p class=\"eyebrow\"><span class=\"status-dot\" aria-hidden=\"true\"></span> SITE 1101 · Personal Portfolio</p>\r\n+        <h1 id=\"hero-title\">Hi, I'm <span>Duyghu Asgarzade.</span></h1>\r\n+        <p class=\"hero-description\">[Short intro]</p>\r\n         <div class=\"hero-actions\">\r\n-          <a class=\"button button-primary\" href=\"projects.html\">Layihələrimə bax <span aria-hidden=\"true\">↗</span></a>\r\n-          <a class=\"text-link\" href=\"about.html\">Mənim haqqımda <span aria-hidden=\"true\">→</span></a>\r\n+          <a class=\"button button-primary\" href=\"projects.html\">View my projects <span aria-hidden=\"true\">↗</span></a>\r\n+          <a class=\"text-link\" href=\"about.html\">About me <span aria-hidden=\"true\">→</span></a>\r\n         </div>\r\n       </div>\r\n       <div class=\"hero-art\" aria-hidden=\"true\">\r\n         <div class=\"orbit orbit-one\"></div>\r\n         <div class=\"orbit orbit-two\"></div>\r\n         <div class=\"hero-monogram\">DA</div>\r\n-        <span class=\"art-label art-label-top\">Öyrən · Yarat</span>\r\n+        <span class=\"art-label art-label-top\">Learn · Create</span>\r\n         <span class=\"art-label art-label-bottom\">HTML / CSS / JS</span>\r\n         <span class=\"spark spark-one\">✳</span>\r\n         <span class=\"spark spark-two\">✦</span>\r\n       </div>\r\n     </section>\r\n \r\n-    <section class=\"intro container\" aria-label=\"Portfolio haqqında\">\r\n-      <span class=\"intro-number\">01 / ANA SƏHİFƏ</span>\r\n-      <p>Sadə ideyalardan mənalı rəqəmsal təcrübələrə — bu portfolio mənim <span>öyrənmə prosesimi</span> göstərir.</p>\r\n+    <section class=\"intro container\" aria-label=\"About this portfolio\">\r\n+      <span class=\"intro-number\">01 / HOME</span>\r\n+      <p>From simple ideas to meaningful digital experiences — this portfolio captures my <span>learning journey</span>.</p>\r\n       <span class=\"intro-arrow\" aria-hidden=\"true\">↓</span>\r\n     </section>\r\n   </main>\r\n \r\n   <footer class=\"site-footer\">\r\n     <div class=\"footer-content container\">\r\n-      <p>© <span id=\"current-year\">2026</span> Duygu Asgarzade <span class=\"footer-separator\">·</span> SITE 1101</p>\r\n+      <p>© <span id=\"current-year\">2026</span> Duyghu Asgarzade <span class=\"footer-separator\">·</span> SITE 1101</p>\r\n       <a class=\"github-link\" href=\"https://github.com/duyghuasgarzade.github.io\" target=\"_blank\" rel=\"noopener noreferrer\">\r\n         <svg class=\"github-icon\" viewBox=\"0 0 24 24\" role=\"img\" aria-labelledby=\"github-title\">\r\n           <title id=\"github-title\">GitHub</title>\r\ndiff --git a/js/main.js b/js/main.js\r\nindex 32f131b..5931afd 100644\r\n--- a/js/main.js\r\n+++ b/js/main.js\r\n@@ -7,8 +7,8 @@ if (menuToggle && primaryMenu) {\r\n     const isExpanded = menuToggle.getAttribute(\"aria-expanded\") === \"true\";\r\n     menuToggle.setAttribute(\"aria-expanded\", String(!isExpanded));\r\n     menuToggle.querySelector(\".menu-toggle-label\").textContent = isExpanded\r\n-      ? \"Menyunu aç\"\r\n-      : \"Menyunu bağla\";\r\n+      ? \"Open menu\"\r\n+      : \"Close menu\";\r\n     primaryMenu.classList.toggle(\"is-open\", !isExpanded);\r\n   });\r\n }\r\n"
            },
            "terminalCommandState": {
              "exitCode": 0
            }
          },
          "toolCallId": "call_ZfS467n4uwriZpr6teF1b4iu",
          "toolId": "powershell",
          "summary": {
            "kind": "command"
          },
          "startedAt": 1796822457101,
          "completedAt": 1796822458047
        },
        {
          "kind": "toolInvocationSerialized",
          "invocationMessage": "Check JavaScript syntax",
          "isConfirmed": {
            "type": 4,
            "selectedButton": "allow-once",
            "selectedButtonKind": "approve"
          },
          "isComplete": true,
          "source": {
            "type": "internal",
            "label": "Built-In"
          },
          "toolSpecificData": {
            "kind": "terminal",
            "commandLine": {
              "original": "node --check js/main.js"
            },
            "editable": false,
            "intention": "Check JavaScript syntax",
            "language": "shellscript",
            "terminalToolSessionId": "{\"terminal\":\"agenthost-terminal://shell/5327a6bb-8a5d-4614-82eb-4bfab2b1537f/call_a5IIuLgFwYASD2VkMFWdW2Hr?%7B%22storage%22%3A%22ahp-session%3A%2F5327a6bb-8a5d-4614-82eb-4bfab2b1537f%22%2C%22session%22%3A%22ahp-session%3A%2F5327a6bb-8a5d-4614-82eb-4bfab2b1537f%22%2C%22chat%22%3A%22ahp-chat%3A%2F0d96e351-afad-4de1-9785-c2622fc9dea3%22%2C%22toolCallId%22%3A%22call_a5IIuLgFwYASD2VkMFWdW2Hr%22%7D\",\"session\":\"ahp-session:/5327a6bb-8a5d-4614-82eb-4bfab2b1537f\"}",
            "terminalCommandUri": {
              "$mid": 1,
              "path": "/5327a6bb-8a5d-4614-82eb-4bfab2b1537f/call_a5IIuLgFwYASD2VkMFWdW2Hr",
              "scheme": "agenthost-terminal",
              "authority": "shell",
              "query": "{\"storage\":\"ahp-session:/5327a6bb-8a5d-4614-82eb-4bfab2b1537f\",\"session\":\"ahp-session:/5327a6bb-8a5d-4614-82eb-4bfab2b1537f\",\"chat\":\"ahp-chat:/0d96e351-afad-4de1-9785-c2622fc9dea3\",\"toolCallId\":\"call_a5IIuLgFwYASD2VkMFWdW2Hr\"}"
            },
            "isPty": false,
            "terminalCommandOutput": {
              "text": "node : The term 'node' is not recognized as the name of a cmdlet, function, script file, or operable program. Check \r\nthe spelling of the name, or if a path was included, verify that the path is correct and try again.\r\nAt line:2 char:1\r\n+ node --check js/main.js\r\n+ ~~~~\r\n    + CategoryInfo          : ObjectNotFound: (node:String) [], CommandNotFoundException\r\n    + FullyQualifiedErrorId : CommandNotFoundException\r\n \r\n"
            },
            "terminalCommandState": {
              "exitCode": 1
            }
          },
          "toolCallId": "call_a5IIuLgFwYASD2VkMFWdW2Hr",
          "toolId": "powershell",
          "summary": {
            "kind": "failed"
          },
          "startedAt": 1796822457108,
          "completedAt": 1796822465596
        },
        {
          "kind": "toolInvocationSerialized",
          "invocationMessage": {
            "value": "Running `$html = Get-Content -Raw index.html; $js = Get-Content -Raw js/main.js; $chec...`",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "isConfirmed": {
            "type": 1
          },
          "isComplete": true,
          "source": {
            "type": "internal",
            "label": "Built-In"
          },
          "toolSpecificData": {
            "kind": "terminal",
            "commandLine": {
              "original": "$html = Get-Content -Raw index.html; $js = Get-Content -Raw js/main.js; $checks = @($html -match '<html lang=\"en\">', $html -match 'Duyghu Asgarzade', $html -match '<p class=\"hero-description\">\\[Short intro\\]</p>', $html -match '>Home</a>', $html -match '>About</a>', $html -match '>Projects</a>', $html -match 'GitHub', $js -match 'Open menu', $js -match 'Close menu'); if ($checks -contains $false) { throw 'A requested language or name check failed.' }; if ($html -match 'Duygu Asgarzade|Əsas|Menyunu|Haqqımda|Layihələr') { throw 'Old Azerbaijani text or name remains.' }; Write-Output 'English language, name, placeholder, navigation, footer, and menu labels verified.'"
            },
            "editable": false,
            "intention": "Verify requested English text and name",
            "language": "shellscript",
            "terminalToolSessionId": "{\"terminal\":\"agenthost-terminal://shell/5327a6bb-8a5d-4614-82eb-4bfab2b1537f/call_NhcJRvqEnXGNNApZ1ao1FeeT?%7B%22storage%22%3A%22ahp-session%3A%2F5327a6bb-8a5d-4614-82eb-4bfab2b1537f%22%2C%22session%22%3A%22ahp-session%3A%2F5327a6bb-8a5d-4614-82eb-4bfab2b1537f%22%2C%22chat%22%3A%22ahp-chat%3A%2F0d96e351-afad-4de1-9785-c2622fc9dea3%22%2C%22toolCallId%22%3A%22call_NhcJRvqEnXGNNApZ1ao1FeeT%22%7D\",\"session\":\"ahp-session:/5327a6bb-8a5d-4614-82eb-4bfab2b1537f\"}",
            "terminalCommandUri": {
              "$mid": 1,
              "path": "/5327a6bb-8a5d-4614-82eb-4bfab2b1537f/call_NhcJRvqEnXGNNApZ1ao1FeeT",
              "scheme": "agenthost-terminal",
              "authority": "shell",
              "query": "{\"storage\":\"ahp-session:/5327a6bb-8a5d-4614-82eb-4bfab2b1537f\",\"session\":\"ahp-session:/5327a6bb-8a5d-4614-82eb-4bfab2b1537f\",\"chat\":\"ahp-chat:/0d96e351-afad-4de1-9785-c2622fc9dea3\",\"toolCallId\":\"call_NhcJRvqEnXGNNApZ1ao1FeeT\"}"
            },
            "isPty": false,
            "terminalCommandOutput": {
              "text": "A requested language or name check failed.\r\nAt line:2 char:403\r\n+ ... s $false) { throw 'A requested language or name check failed.' }; if  ...\r\n+                 ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~\r\n    + CategoryInfo          : OperationStopped: (A requested lan...e check failed.:String) [], RuntimeException\r\n    + FullyQualifiedErrorId : A requested language or name check failed.\r\n \r\n"
            },
            "terminalCommandState": {
              "exitCode": 1
            }
          },
          "toolCallId": "call_NhcJRvqEnXGNNApZ1ao1FeeT",
          "toolId": "powershell",
          "summary": {
            "kind": "failed"
          },
          "startedAt": 1796822457119,
          "completedAt": 1796822458055
        },
        {
          "kind": "thinking",
          "id": "dc86ca54-c1cb-4090-a85e-4bf10f28b570",
          "value": "**Troubleshooting regex issues**\n\nI’m looking at a regex that seems to have failed. It appears that the exact one-line hero might be the problem. I wonder if whitespace in a regex pattern is causing it to miss things like `<li><a href...`. Using a regex for `$html -match '<p class=\"hero-description\">\\[Short intro\\]</p>'` might be another angle to consider. I think I should print some booleans to help troubleshoot where the issue lies.",
          "reasoningTimingSource": "provider",
          "reasoningStartedAt": 1796822468379,
          "reasoningDurationMs": 717,
          "generatedTitle": "Troubleshooting regex issues"
        },
        {
          "value": "The changes are present in the diff; I’m tightening the final verification because the first script check used a regex that was too strict.",
          "isTrusted": false,
          "supportThemeIcons": false,
          "supportHtml": false
        },
        {
          "kind": "toolInvocationSerialized",
          "invocationMessage": "Run final text assertions",
          "isConfirmed": {
            "type": 4,
            "selectedButton": "allow-once",
            "selectedButtonKind": "approve"
          },
          "isComplete": true,
          "source": {
            "type": "internal",
            "label": "Built-In"
          },
          "toolSpecificData": {
            "kind": "terminal",
            "commandLine": {
              "original": "$html = Get-Content -Raw index.html; $js = Get-Content -Raw js/main.js; @('lang en: ' + ($html.Contains('<html lang=\"en\">')), 'name: ' + ($html.Contains('Duyghu Asgarzade')), 'placeholder: ' + ($html.Contains('[Short intro]')), 'home: ' + ($html.Contains('>Home</a>')), 'about: ' + ($html.Contains('>About</a>')), 'projects: ' + ($html.Contains('>Projects</a>')), 'github: ' + ($html.Contains('GitHub')), 'open: ' + ($js.Contains('Open menu')), 'close: ' + ($js.Contains('Close menu')), 'old name: ' + ($html.Contains('Duygu Asgarzade')), 'az nav: ' + ($html.Contains('Haqqımda') -or $html.Contains('Layihələr') -or $html.Contains('Ana səhifə')))"
            },
            "editable": false,
            "intention": "Run final text assertions",
            "language": "shellscript",
            "terminalToolSessionId": "{\"terminal\":\"agenthost-terminal://shell/5327a6bb-8a5d-4614-82eb-4bfab2b1537f/call_URsTbPPIUmCsOOuip9tRn0Ld?%7B%22storage%22%3A%22ahp-session%3A%2F5327a6bb-8a5d-4614-82eb-4bfab2b1537f%22%2C%22session%22%3A%22ahp-session%3A%2F5327a6bb-8a5d-4614-82eb-4bfab2b1537f%22%2C%22chat%22%3A%22ahp-chat%3A%2F0d96e351-afad-4de1-9785-c2622fc9dea3%22%2C%22toolCallId%22%3A%22call_URsTbPPIUmCsOOuip9tRn0Ld%22%7D\",\"session\":\"ahp-session:/5327a6bb-8a5d-4614-82eb-4bfab2b1537f\"}",
            "terminalCommandUri": {
              "$mid": 1,
              "path": "/5327a6bb-8a5d-4614-82eb-4bfab2b1537f/call_URsTbPPIUmCsOOuip9tRn0Ld",
              "scheme": "agenthost-terminal",
              "authority": "shell",
              "query": "{\"storage\":\"ahp-session:/5327a6bb-8a5d-4614-82eb-4bfab2b1537f\",\"session\":\"ahp-session:/5327a6bb-8a5d-4614-82eb-4bfab2b1537f\",\"chat\":\"ahp-chat:/0d96e351-afad-4de1-9785-c2622fc9dea3\",\"toolCallId\":\"call_URsTbPPIUmCsOOuip9tRn0Ld\"}"
            },
            "isPty": false,
            "terminalCommandOutput": {
              "text": "lang en: True name: True placeholder: True home: True about: True projects: True github: True open: True close: True old name: False az nav: False\r\n"
            },
            "terminalCommandState": {
              "exitCode": 0
            }
          },
          "toolCallId": "call_URsTbPPIUmCsOOuip9tRn0Ld",
          "toolId": "powershell",
          "summary": {
            "kind": "command"
          },
          "startedAt": 1796822469249,
          "completedAt": 1796822485575
        },
        {
          "value": "Updated the site to English:\n\n- Set `<html lang=\"en\">`\n- Translated navigation, buttons, labels, and footer text\n- Changed the name to **Duyghu Asgarzade**\n- Set the hero paragraph to `[Short intro]`\n- Updated mobile menu labels in [js/main.js](/C:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/js/main.js)\n\nFinal text checks passed.",
          "isTrusted": false,
          "supportThemeIcons": false,
          "supportHtml": false
        }
      ],
      "agent": {
        "id": "agent-host-copilotcli",
        "name": "agent-host-copilotcli",
        "fullName": "Copilot",
        "description": "Copilot SDK agent running in the local agent host process",
        "extensionId": {
          "value": "vscode.agent-host",
          "_lower": "vscode.agent-host"
        },
        "extensionPublisherId": "vscode",
        "extensionDisplayName": "Agent Host",
        "isDefault": false,
        "isDynamic": true,
        "isCore": true,
        "metadata": {
          "themeIcon": {
            "id": "copilot"
          }
        },
        "slashCommands": [],
        "locations": [
          "panel"
        ],
        "modes": [
          "agent",
          "ask"
        ],
        "disambiguation": []
      },
      "timestamp": 1796822440975,
      "modelId": "agent-host-copilotcli:auto",
      "modelConfiguration": {
        "tier": "balance",
        "vscode.modelConfiguration.tier.source": "default"
      },
      "modeInfo": {
        "kind": "agent",
        "isBuiltin": true,
        "telemetryModeId": "agent"
      },
      "responseId": "response_f8ba603b-aa00-4014-9776-8839724fb583",
      "result": {
        "timings": {
          "firstProgress": 5196,
          "totalElapsed": 47484
        },
        "details": "Copilot Fusion (mai-code-2-flash) • 0.4 credits",
        "metadata": {
          "resolvedModel": "mai-code-2-flash"
        }
      },
      "responseMarkdownInfo": [],
      "followups": [],
      "modelState": {
        "value": 1,
        "completedAt": 1796822488908
      },
      "contentReferences": [],
      "codeCitations": [],
      "responseTimestamp": 1796822440975,
      "timeSpentWaiting": 20811,
      "promptTokens": 25948,
      "completionTokens": 1231,
      "lastCallCompletionTokens": 117,
      "latestModelCall": {
        "duration": 2987,
        "outputTokens": 117
      },
      "copilotCredits": 0.422752,
      "modelTotals": [
        {
          "model": "mai-code-2-flash",
          "inputTokens": 110309,
          "cachedTokens": 82432,
          "outputTokens": 1231
        }
      ],
      "sessionCopilotCredits": 0.383214,
      "sessionCopilotCreditsStatus": "complete",
      "elapsedMs": 27122
    },
    {
      "requestId": "request_e93a88b7-6db9-461d-aac6-ffdb5ebe23da",
      "message": {
        "parts": [
          {
            "range": {
              "start": 0,
              "endExclusive": 75
            },
            "editorRange": {
              "startLineNumber": 1,
              "startColumn": 1,
              "endLineNumber": 3,
              "endColumn": 9
            },
            "text": "git add .\r\ngit commit -m \"Translate site to English and fix name\"\r\ngit push",
            "kind": "text"
          }
        ],
        "text": "git add .\r\ngit commit -m \"Translate site to English and fix name\"\r\ngit push"
      },
      "variableData": {
        "variables": []
      },
      "response": [
        {
          "kind": "thinking",
          "id": "70c48b91-c40c-418b-9517-fa8f03285802",
          "value": "**Executing skill requirements**\n\nIt looks like we can move forward, but I need to confirm if commit skills are indeed necessary since the user has explicitly requested them. It's likely that having the required skill to commit is mandatory. However, the instructions suggest that the skill should be loaded first when there’s a match. So, I’ll make sure to load the commit skill efficiently before proceeding.",
          "reasoningTimingSource": "provider",
          "reasoningStartedAt": 1796822546181,
          "reasoningDurationMs": 1803,
          "generatedTitle": "Executing skill requirements"
        },
        {
          "kind": "toolInvocationSerialized",
          "invocationMessage": {
            "value": "Read skill [commit](file:///c%3A/Users/duygu/AppData/Roaming/Code/agentPlugins/vscode-synced-customization-agent-host-copilotcli-1058001982/890990248/skills/commit/SKILL.md?vscodeLinkType%3Dskill)",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "pastTenseMessage": {
            "value": "Read skill [commit](file:///c%3A/Users/duygu/AppData/Roaming/Code/agentPlugins/vscode-synced-customization-agent-host-copilotcli-1058001982/890990248/skills/commit/SKILL.md?vscodeLinkType%3Dskill)",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "isConfirmed": {
            "type": 1
          },
          "isComplete": true,
          "source": {
            "type": "internal",
            "label": "Built-In"
          },
          "resultDetails": {
            "input": "{\"skill\":\"commit\"}",
            "inputLanguage": "json",
            "output": [],
            "isError": false
          },
          "toolCallId": "synth-skill-ce6737db-8a58-4067-aa9f-9054afde613d",
          "toolId": "skill",
          "summary": {
            "kind": "unknown"
          },
          "startedAt": 1796822548010,
          "completedAt": 1796822548020
        },
        {
          "kind": "thinking",
          "id": "60441676-225e-4c6c-aa47-f568d3f407c8",
          "value": "**Considering push approval sequence**\n\nI'm wondering if the user's request involves explicit approval for a git push. It seems like it does, so I'll need to run the appropriate sequence. First, I should check the status or log conventions to ensure everything is in order. Maybe I can handle the status and log in parallel to streamline the process. Keeping things organized is key, so I'm checking all the necessary steps!",
          "reasoningTimingSource": "provider",
          "reasoningStartedAt": 1796822553831,
          "reasoningDurationMs": 1440,
          "generatedTitle": "Considering push approval sequence"
        },
        {
          "value": "I’ll check the repository state and commit conventions, then stage, commit, and push the requested changes.",
          "isTrusted": false,
          "supportThemeIcons": false,
          "supportHtml": false
        },
        {
          "kind": "toolInvocationSerialized",
          "invocationMessage": {
            "value": "Running `git --no-pager log --oneline -20`",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "isConfirmed": {
            "type": 1
          },
          "isComplete": true,
          "source": {
            "type": "internal",
            "label": "Built-In"
          },
          "toolSpecificData": {
            "kind": "terminal",
            "commandLine": {
              "original": "git --no-pager log --oneline -20"
            },
            "editable": false,
            "intention": "Review recent commit convention",
            "language": "shellscript",
            "terminalToolSessionId": "{\"terminal\":\"agenthost-terminal://shell/5327a6bb-8a5d-4614-82eb-4bfab2b1537f/call_rKaI4989aIhvUL0VQOmLS1Mx?%7B%22storage%22%3A%22ahp-session%3A%2F5327a6bb-8a5d-4614-82eb-4bfab2b1537f%22%2C%22session%22%3A%22ahp-session%3A%2F5327a6bb-8a5d-4614-82eb-4bfab2b1537f%22%2C%22chat%22%3A%22ahp-chat%3A%2F0d96e351-afad-4de1-9785-c2622fc9dea3%22%2C%22toolCallId%22%3A%22call_rKaI4989aIhvUL0VQOmLS1Mx%22%7D\",\"session\":\"ahp-session:/5327a6bb-8a5d-4614-82eb-4bfab2b1537f\"}",
            "terminalCommandUri": {
              "$mid": 1,
              "path": "/5327a6bb-8a5d-4614-82eb-4bfab2b1537f/call_rKaI4989aIhvUL0VQOmLS1Mx",
              "scheme": "agenthost-terminal",
              "authority": "shell",
              "query": "{\"storage\":\"ahp-session:/5327a6bb-8a5d-4614-82eb-4bfab2b1537f\",\"session\":\"ahp-session:/5327a6bb-8a5d-4614-82eb-4bfab2b1537f\",\"chat\":\"ahp-chat:/0d96e351-afad-4de1-9785-c2622fc9dea3\",\"toolCallId\":\"call_rKaI4989aIhvUL0VQOmLS1Mx\"}"
            },
            "isPty": false,
            "terminalCommandOutput": {
              "text": "3b904f4 Add project structure and home page\r\n897a4fd Initial commit\r\n"
            },
            "terminalCommandState": {
              "exitCode": 0
            }
          },
          "toolCallId": "call_rKaI4989aIhvUL0VQOmLS1Mx",
          "toolId": "powershell",
          "summary": {
            "kind": "command"
          },
          "startedAt": 1796822555467,
          "completedAt": 1796822556365
        },
        {
          "kind": "toolInvocationSerialized",
          "presentation": "hiddenAfterComplete",
          "invocationMessage": "Review user commit style",
          "isConfirmed": {
            "type": 5,
            "source": "user"
          },
          "isComplete": true,
          "source": {
            "type": "internal",
            "label": "Built-In"
          },
          "toolSpecificData": {
            "kind": "terminal",
            "commandLine": {
              "original": "git --no-pager log --oneline --author=\"$(git config user.name)\" -10"
            },
            "editable": false,
            "intention": "Review user commit style",
            "language": "powershell"
          },
          "toolCallId": "call_1Dl6POPM0M7ELQUDRaKJshdA",
          "toolId": "powershell",
          "startedAt": 1796822555493,
          "completedAt": 1796822583744
        },
        {
          "kind": "toolInvocationSerialized",
          "invocationMessage": {
            "value": "Running `git --no-pager status --short --branch`",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "isConfirmed": {
            "type": 1
          },
          "isComplete": true,
          "source": {
            "type": "internal",
            "label": "Built-In"
          },
          "toolSpecificData": {
            "kind": "terminal",
            "commandLine": {
              "original": "git --no-pager status --short --branch"
            },
            "editable": false,
            "intention": "Check repository status",
            "language": "shellscript",
            "terminalToolSessionId": "{\"terminal\":\"agenthost-terminal://shell/5327a6bb-8a5d-4614-82eb-4bfab2b1537f/call_IEaHg1yccWTjWPNbutK2LQ0c?%7B%22storage%22%3A%22ahp-session%3A%2F5327a6bb-8a5d-4614-82eb-4bfab2b1537f%22%2C%22session%22%3A%22ahp-session%3A%2F5327a6bb-8a5d-4614-82eb-4bfab2b1537f%22%2C%22chat%22%3A%22ahp-chat%3A%2F0d96e351-afad-4de1-9785-c2622fc9dea3%22%2C%22toolCallId%22%3A%22call_IEaHg1yccWTjWPNbutK2LQ0c%22%7D\",\"session\":\"ahp-session:/5327a6bb-8a5d-4614-82eb-4bfab2b1537f\"}",
            "terminalCommandUri": {
              "$mid": 1,
              "path": "/5327a6bb-8a5d-4614-82eb-4bfab2b1537f/call_IEaHg1yccWTjWPNbutK2LQ0c",
              "scheme": "agenthost-terminal",
              "authority": "shell",
              "query": "{\"storage\":\"ahp-session:/5327a6bb-8a5d-4614-82eb-4bfab2b1537f\",\"session\":\"ahp-session:/5327a6bb-8a5d-4614-82eb-4bfab2b1537f\",\"chat\":\"ahp-chat:/0d96e351-afad-4de1-9785-c2622fc9dea3\",\"toolCallId\":\"call_IEaHg1yccWTjWPNbutK2LQ0c\"}"
            },
            "isPty": false,
            "terminalCommandOutput": {
              "text": "## main...origin/main\r\n M index.html\r\n M js/main.js\r\n?? chat1.md\r\n"
            },
            "terminalCommandState": {
              "exitCode": 0
            }
          },
          "toolCallId": "call_IEaHg1yccWTjWPNbutK2LQ0c",
          "toolId": "powershell",
          "summary": {
            "kind": "command"
          },
          "startedAt": 1796822555501,
          "completedAt": 1796822556378
        },
        {
          "value": "The working tree has two source edits and an existing untracked chat log. Since you explicitly requested `git add .`, I’ll include it, inspect the staged diff, and commit.",
          "isTrusted": false,
          "supportThemeIcons": false,
          "supportHtml": false
        },
        {
          "kind": "toolInvocationSerialized",
          "presentation": "hiddenAfterComplete",
          "invocationMessage": "Stage changes and inspect commit contents",
          "isConfirmed": {
            "type": 5,
            "source": "user"
          },
          "isComplete": true,
          "source": {
            "type": "internal",
            "label": "Built-In"
          },
          "toolSpecificData": {
            "kind": "terminal",
            "commandLine": {
              "original": "git add .; git --no-pager diff --cached --stat; git --no-pager diff --cached -- index.html js/main.js; git --no-pager diff --cached --stat -- chat1.md"
            },
            "editable": false,
            "intention": "Stage changes and inspect commit contents",
            "language": "powershell"
          },
          "toolCallId": "call_r09wouU5oQIVdBiwWBmj4TiK",
          "toolId": "powershell",
          "startedAt": 1796822589310,
          "completedAt": 1796822591937
        },
        {
          "kind": "toolInvocationSerialized",
          "invocationMessage": "Stage requested changes",
          "isConfirmed": {
            "type": 4,
            "selectedButton": "allow-once",
            "selectedButtonKind": "approve"
          },
          "isComplete": true,
          "source": {
            "type": "internal",
            "label": "Built-In"
          },
          "toolSpecificData": {
            "kind": "terminal",
            "commandLine": {
              "original": "git add ."
            },
            "editable": false,
            "intention": "Stage requested changes",
            "language": "shellscript",
            "terminalToolSessionId": "{\"terminal\":\"agenthost-terminal://shell/5327a6bb-8a5d-4614-82eb-4bfab2b1537f/call_P2XxD5el8VbCG4Ev7rZyC1nq?%7B%22storage%22%3A%22ahp-session%3A%2F5327a6bb-8a5d-4614-82eb-4bfab2b1537f%22%2C%22session%22%3A%22ahp-session%3A%2F5327a6bb-8a5d-4614-82eb-4bfab2b1537f%22%2C%22chat%22%3A%22ahp-chat%3A%2F0d96e351-afad-4de1-9785-c2622fc9dea3%22%2C%22toolCallId%22%3A%22call_P2XxD5el8VbCG4Ev7rZyC1nq%22%7D\",\"session\":\"ahp-session:/5327a6bb-8a5d-4614-82eb-4bfab2b1537f\"}",
            "terminalCommandUri": {
              "$mid": 1,
              "path": "/5327a6bb-8a5d-4614-82eb-4bfab2b1537f/call_P2XxD5el8VbCG4Ev7rZyC1nq",
              "scheme": "agenthost-terminal",
              "authority": "shell",
              "query": "{\"storage\":\"ahp-session:/5327a6bb-8a5d-4614-82eb-4bfab2b1537f\",\"session\":\"ahp-session:/5327a6bb-8a5d-4614-82eb-4bfab2b1537f\",\"chat\":\"ahp-chat:/0d96e351-afad-4de1-9785-c2622fc9dea3\",\"toolCallId\":\"call_P2XxD5el8VbCG4Ev7rZyC1nq\"}"
            },
            "isPty": false,
            "terminalCommandOutput": {
              "text": "\r\n<shellId: 15 completed with exit code 0>"
            },
            "terminalCommandState": {
              "exitCode": 0
            }
          },
          "toolCallId": "call_P2XxD5el8VbCG4Ev7rZyC1nq",
          "toolId": "powershell",
          "summary": {
            "kind": "command"
          },
          "startedAt": 1796822596091,
          "completedAt": 1796822638749
        },
        {
          "kind": "toolInvocationSerialized",
          "invocationMessage": {
            "value": "Running `git --no-pager diff --cached --stat`",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "isConfirmed": {
            "type": 1
          },
          "isComplete": true,
          "source": {
            "type": "internal",
            "label": "Built-In"
          },
          "toolSpecificData": {
            "kind": "terminal",
            "commandLine": {
              "original": "git --no-pager diff --cached --stat"
            },
            "editable": false,
            "intention": "Summarize staged changes",
            "language": "shellscript",
            "terminalToolSessionId": "{\"terminal\":\"agenthost-terminal://shell/5327a6bb-8a5d-4614-82eb-4bfab2b1537f/call_l0hTRboqQ1eqOKaU9N3SpBSm?%7B%22storage%22%3A%22ahp-session%3A%2F5327a6bb-8a5d-4614-82eb-4bfab2b1537f%22%2C%22session%22%3A%22ahp-session%3A%2F5327a6bb-8a5d-4614-82eb-4bfab2b1537f%22%2C%22chat%22%3A%22ahp-chat%3A%2F0d96e351-afad-4de1-9785-c2622fc9dea3%22%2C%22toolCallId%22%3A%22call_l0hTRboqQ1eqOKaU9N3SpBSm%22%7D\",\"session\":\"ahp-session:/5327a6bb-8a5d-4614-82eb-4bfab2b1537f\"}",
            "terminalCommandUri": {
              "$mid": 1,
              "path": "/5327a6bb-8a5d-4614-82eb-4bfab2b1537f/call_l0hTRboqQ1eqOKaU9N3SpBSm",
              "scheme": "agenthost-terminal",
              "authority": "shell",
              "query": "{\"storage\":\"ahp-session:/5327a6bb-8a5d-4614-82eb-4bfab2b1537f\",\"session\":\"ahp-session:/5327a6bb-8a5d-4614-82eb-4bfab2b1537f\",\"chat\":\"ahp-chat:/0d96e351-afad-4de1-9785-c2622fc9dea3\",\"toolCallId\":\"call_l0hTRboqQ1eqOKaU9N3SpBSm\"}"
            },
            "isPty": false,
            "terminalCommandOutput": {
              "text": "\r\n<shellId: 16 completed with exit code 0>"
            },
            "terminalCommandState": {
              "exitCode": 0
            }
          },
          "toolCallId": "call_l0hTRboqQ1eqOKaU9N3SpBSm",
          "toolId": "powershell",
          "summary": {
            "kind": "command"
          },
          "startedAt": 1796822642740,
          "completedAt": 1796822643810
        },
        {
          "kind": "toolInvocationSerialized",
          "invocationMessage": {
            "value": "Running `git --no-pager diff --cached -- index.html js/main.js`",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "isConfirmed": {
            "type": 1
          },
          "isComplete": true,
          "source": {
            "type": "internal",
            "label": "Built-In"
          },
          "toolSpecificData": {
            "kind": "terminal",
            "commandLine": {
              "original": "git --no-pager diff --cached -- index.html js/main.js"
            },
            "editable": false,
            "intention": "Inspect staged source diff",
            "language": "shellscript",
            "terminalToolSessionId": "{\"terminal\":\"agenthost-terminal://shell/5327a6bb-8a5d-4614-82eb-4bfab2b1537f/call_UVLwxeeHaUaFfyraYveZPr1I?%7B%22storage%22%3A%22ahp-session%3A%2F5327a6bb-8a5d-4614-82eb-4bfab2b1537f%22%2C%22session%22%3A%22ahp-session%3A%2F5327a6bb-8a5d-4614-82eb-4bfab2b1537f%22%2C%22chat%22%3A%22ahp-chat%3A%2F0d96e351-afad-4de1-9785-c2622fc9dea3%22%2C%22toolCallId%22%3A%22call_UVLwxeeHaUaFfyraYveZPr1I%22%7D\",\"session\":\"ahp-session:/5327a6bb-8a5d-4614-82eb-4bfab2b1537f\"}",
            "terminalCommandUri": {
              "$mid": 1,
              "path": "/5327a6bb-8a5d-4614-82eb-4bfab2b1537f/call_UVLwxeeHaUaFfyraYveZPr1I",
              "scheme": "agenthost-terminal",
              "authority": "shell",
              "query": "{\"storage\":\"ahp-session:/5327a6bb-8a5d-4614-82eb-4bfab2b1537f\",\"session\":\"ahp-session:/5327a6bb-8a5d-4614-82eb-4bfab2b1537f\",\"chat\":\"ahp-chat:/0d96e351-afad-4de1-9785-c2622fc9dea3\",\"toolCallId\":\"call_UVLwxeeHaUaFfyraYveZPr1I\"}"
            },
            "isPty": false,
            "terminalCommandOutput": {
              "text": "\r\n<shellId: 18 completed with exit code 0>"
            },
            "terminalCommandState": {
              "exitCode": 0
            }
          },
          "toolCallId": "call_UVLwxeeHaUaFfyraYveZPr1I",
          "toolId": "powershell",
          "summary": {
            "kind": "command"
          },
          "startedAt": 1796822642764,
          "completedAt": 1796822643829
        },
        {
          "kind": "toolInvocationSerialized",
          "invocationMessage": {
            "value": "Running `git --no-pager status --short --branch`",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "isConfirmed": {
            "type": 1
          },
          "isComplete": true,
          "source": {
            "type": "internal",
            "label": "Built-In"
          },
          "toolSpecificData": {
            "kind": "terminal",
            "commandLine": {
              "original": "git --no-pager status --short --branch"
            },
            "editable": false,
            "intention": "Confirm staged status",
            "language": "shellscript",
            "terminalToolSessionId": "{\"terminal\":\"agenthost-terminal://shell/5327a6bb-8a5d-4614-82eb-4bfab2b1537f/call_6iW88i0gicI2mxjshbkq8k1N?%7B%22storage%22%3A%22ahp-session%3A%2F5327a6bb-8a5d-4614-82eb-4bfab2b1537f%22%2C%22session%22%3A%22ahp-session%3A%2F5327a6bb-8a5d-4614-82eb-4bfab2b1537f%22%2C%22chat%22%3A%22ahp-chat%3A%2F0d96e351-afad-4de1-9785-c2622fc9dea3%22%2C%22toolCallId%22%3A%22call_6iW88i0gicI2mxjshbkq8k1N%22%7D\",\"session\":\"ahp-session:/5327a6bb-8a5d-4614-82eb-4bfab2b1537f\"}",
            "terminalCommandUri": {
              "$mid": 1,
              "path": "/5327a6bb-8a5d-4614-82eb-4bfab2b1537f/call_6iW88i0gicI2mxjshbkq8k1N",
              "scheme": "agenthost-terminal",
              "authority": "shell",
              "query": "{\"storage\":\"ahp-session:/5327a6bb-8a5d-4614-82eb-4bfab2b1537f\",\"session\":\"ahp-session:/5327a6bb-8a5d-4614-82eb-4bfab2b1537f\",\"chat\":\"ahp-chat:/0d96e351-afad-4de1-9785-c2622fc9dea3\",\"toolCallId\":\"call_6iW88i0gicI2mxjshbkq8k1N\"}"
            },
            "isPty": false,
            "terminalCommandOutput": {
              "text": "## main...origin/main [ahead 1]\r\n"
            },
            "terminalCommandState": {
              "exitCode": 0
            }
          },
          "toolCallId": "call_6iW88i0gicI2mxjshbkq8k1N",
          "toolId": "powershell",
          "summary": {
            "kind": "command"
          },
          "startedAt": 1796822642769,
          "completedAt": 1796822643691
        },
        {
          "kind": "thinking",
          "id": "7e813e78-12b5-4d3e-99ad-b7b80b03cd58",
          "value": "**Looking into git status**\n\nI'm noticing an interesting status indicating that I'm ahead by one commit, but there’s no \"M\" for modified files. Could it be that a prior commit was made? The log reference indicates some earlier activity, but the current status implies there might have been a git add or hooks involved. I need to check the log and status for clearer insights. I'll check log -3 and the current status more thoroughly.",
          "reasoningTimingSource": "provider",
          "reasoningStartedAt": 1796822646951,
          "reasoningDurationMs": 2169,
          "generatedTitle": "Looking into git status"
        },
        {
          "kind": "toolInvocationSerialized",
          "invocationMessage": {
            "value": "Running `git --no-pager log --oneline -3`",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "isConfirmed": {
            "type": 1
          },
          "isComplete": true,
          "source": {
            "type": "internal",
            "label": "Built-In"
          },
          "toolSpecificData": {
            "kind": "terminal",
            "commandLine": {
              "original": "git --no-pager log --oneline -3"
            },
            "editable": false,
            "intention": "Check latest commit",
            "language": "shellscript",
            "terminalToolSessionId": "{\"terminal\":\"agenthost-terminal://shell/5327a6bb-8a5d-4614-82eb-4bfab2b1537f/call_39frtsOfSGVOlTheq4Ev4BSJ?%7B%22storage%22%3A%22ahp-session%3A%2F5327a6bb-8a5d-4614-82eb-4bfab2b1537f%22%2C%22session%22%3A%22ahp-session%3A%2F5327a6bb-8a5d-4614-82eb-4bfab2b1537f%22%2C%22chat%22%3A%22ahp-chat%3A%2F0d96e351-afad-4de1-9785-c2622fc9dea3%22%2C%22toolCallId%22%3A%22call_39frtsOfSGVOlTheq4Ev4BSJ%22%7D\",\"session\":\"ahp-session:/5327a6bb-8a5d-4614-82eb-4bfab2b1537f\"}",
            "terminalCommandUri": {
              "$mid": 1,
              "path": "/5327a6bb-8a5d-4614-82eb-4bfab2b1537f/call_39frtsOfSGVOlTheq4Ev4BSJ",
              "scheme": "agenthost-terminal",
              "authority": "shell",
              "query": "{\"storage\":\"ahp-session:/5327a6bb-8a5d-4614-82eb-4bfab2b1537f\",\"session\":\"ahp-session:/5327a6bb-8a5d-4614-82eb-4bfab2b1537f\",\"chat\":\"ahp-chat:/0d96e351-afad-4de1-9785-c2622fc9dea3\",\"toolCallId\":\"call_39frtsOfSGVOlTheq4Ev4BSJ\"}"
            },
            "isPty": false,
            "terminalCommandOutput": {
              "text": "0be64b6 Translate site to English and fix name\r\n3b904f4 Add project structure and home page\r\n897a4fd Initial commit\r\n"
            },
            "terminalCommandState": {
              "exitCode": 0
            }
          },
          "toolCallId": "call_39frtsOfSGVOlTheq4Ev4BSJ",
          "toolId": "powershell",
          "summary": {
            "kind": "command"
          },
          "startedAt": 1796822649177,
          "completedAt": 1796822650534
        },
        {
          "kind": "toolInvocationSerialized",
          "invocationMessage": "Verify working tree is clean",
          "isConfirmed": {
            "type": 1
          },
          "isComplete": true,
          "source": {
            "type": "internal",
            "label": "Built-In"
          },
          "toolSpecificData": {
            "kind": "terminal",
            "commandLine": {
              "original": "git --no-pager status --porcelain=v1"
            },
            "editable": false,
            "intention": "Verify working tree is clean",
            "language": "shellscript",
            "terminalToolSessionId": "{\"terminal\":\"agenthost-terminal://shell/5327a6bb-8a5d-4614-82eb-4bfab2b1537f/call_CvWYefpKZgIhv84HdTFcU4ZR?%7B%22storage%22%3A%22ahp-session%3A%2F5327a6bb-8a5d-4614-82eb-4bfab2b1537f%22%2C%22session%22%3A%22ahp-session%3A%2F5327a6bb-8a5d-4614-82eb-4bfab2b1537f%22%2C%22chat%22%3A%22ahp-chat%3A%2F0d96e351-afad-4de1-9785-c2622fc9dea3%22%2C%22toolCallId%22%3A%22call_CvWYefpKZgIhv84HdTFcU4ZR%22%7D\",\"session\":\"ahp-session:/5327a6bb-8a5d-4614-82eb-4bfab2b1537f\"}",
            "terminalCommandUri": {
              "$mid": 1,
              "path": "/5327a6bb-8a5d-4614-82eb-4bfab2b1537f/call_CvWYefpKZgIhv84HdTFcU4ZR",
              "scheme": "agenthost-terminal",
              "authority": "shell",
              "query": "{\"storage\":\"ahp-session:/5327a6bb-8a5d-4614-82eb-4bfab2b1537f\",\"session\":\"ahp-session:/5327a6bb-8a5d-4614-82eb-4bfab2b1537f\",\"chat\":\"ahp-chat:/0d96e351-afad-4de1-9785-c2622fc9dea3\",\"toolCallId\":\"call_CvWYefpKZgIhv84HdTFcU4ZR\"}"
            },
            "isPty": false,
            "terminalCommandOutput": {
              "text": "\r\n<shellId: 21 completed with exit code 0>"
            },
            "terminalCommandState": {
              "exitCode": 0
            }
          },
          "toolCallId": "call_CvWYefpKZgIhv84HdTFcU4ZR",
          "toolId": "powershell",
          "summary": {
            "kind": "command"
          },
          "startedAt": 1796822649264,
          "completedAt": 1796822650611
        },
        {
          "kind": "toolInvocationSerialized",
          "invocationMessage": {
            "value": "Running `git --no-pager show --stat --oneline -1`",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "isConfirmed": {
            "type": 1
          },
          "isComplete": true,
          "source": {
            "type": "internal",
            "label": "Built-In"
          },
          "toolSpecificData": {
            "kind": "terminal",
            "commandLine": {
              "original": "git --no-pager show --stat --oneline -1"
            },
            "editable": false,
            "intention": "Inspect latest commit summary",
            "language": "shellscript",
            "terminalToolSessionId": "{\"terminal\":\"agenthost-terminal://shell/5327a6bb-8a5d-4614-82eb-4bfab2b1537f/call_EbpTEObaEikA38CDQ1yYu1xo?%7B%22storage%22%3A%22ahp-session%3A%2F5327a6bb-8a5d-4614-82eb-4bfab2b1537f%22%2C%22session%22%3A%22ahp-session%3A%2F5327a6bb-8a5d-4614-82eb-4bfab2b1537f%22%2C%22chat%22%3A%22ahp-chat%3A%2F0d96e351-afad-4de1-9785-c2622fc9dea3%22%2C%22toolCallId%22%3A%22call_EbpTEObaEikA38CDQ1yYu1xo%22%7D\",\"session\":\"ahp-session:/5327a6bb-8a5d-4614-82eb-4bfab2b1537f\"}",
            "terminalCommandUri": {
              "$mid": 1,
              "path": "/5327a6bb-8a5d-4614-82eb-4bfab2b1537f/call_EbpTEObaEikA38CDQ1yYu1xo",
              "scheme": "agenthost-terminal",
              "authority": "shell",
              "query": "{\"storage\":\"ahp-session:/5327a6bb-8a5d-4614-82eb-4bfab2b1537f\",\"session\":\"ahp-session:/5327a6bb-8a5d-4614-82eb-4bfab2b1537f\",\"chat\":\"ahp-chat:/0d96e351-afad-4de1-9785-c2622fc9dea3\",\"toolCallId\":\"call_EbpTEObaEikA38CDQ1yYu1xo\"}"
            },
            "isPty": false,
            "terminalCommandOutput": {
              "text": "0be64b6 Translate site to English and fix name\r\n chat1.md   | 995 +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++\r\n index.html |  43 ++-\r\n js/main.js |   4 +-\r\n 3 files changed, 1017 insertions(+), 25 deletions(-)\r\n"
            },
            "terminalCommandState": {
              "exitCode": 0
            }
          },
          "toolCallId": "call_EbpTEObaEikA38CDQ1yYu1xo",
          "toolId": "powershell",
          "summary": {
            "kind": "command"
          },
          "startedAt": 1796822649500,
          "completedAt": 1796822650597
        },
        {
          "value": "The commit has already been created with the requested subject and the working tree is clean; I’m verifying the commit and pushing it now.",
          "isTrusted": false,
          "supportThemeIcons": false,
          "supportHtml": false
        },
        {
          "kind": "toolInvocationSerialized",
          "invocationMessage": "Push commit to origin",
          "isConfirmed": {
            "type": 4,
            "selectedButton": "allow-once",
            "selectedButtonKind": "approve"
          },
          "isComplete": true,
          "source": {
            "type": "internal",
            "label": "Built-In"
          },
          "toolSpecificData": {
            "kind": "terminal",
            "commandLine": {
              "original": "git push"
            },
            "editable": false,
            "intention": "Push commit to origin",
            "language": "shellscript",
            "terminalToolSessionId": "{\"terminal\":\"agenthost-terminal://shell/5327a6bb-8a5d-4614-82eb-4bfab2b1537f/call_2N1T01BKJYcLLEbszXiYyNKZ?%7B%22storage%22%3A%22ahp-session%3A%2F5327a6bb-8a5d-4614-82eb-4bfab2b1537f%22%2C%22session%22%3A%22ahp-session%3A%2F5327a6bb-8a5d-4614-82eb-4bfab2b1537f%22%2C%22chat%22%3A%22ahp-chat%3A%2F0d96e351-afad-4de1-9785-c2622fc9dea3%22%2C%22toolCallId%22%3A%22call_2N1T01BKJYcLLEbszXiYyNKZ%22%7D\",\"session\":\"ahp-session:/5327a6bb-8a5d-4614-82eb-4bfab2b1537f\"}",
            "terminalCommandUri": {
              "$mid": 1,
              "path": "/5327a6bb-8a5d-4614-82eb-4bfab2b1537f/call_2N1T01BKJYcLLEbszXiYyNKZ",
              "scheme": "agenthost-terminal",
              "authority": "shell",
              "query": "{\"storage\":\"ahp-session:/5327a6bb-8a5d-4614-82eb-4bfab2b1537f\",\"session\":\"ahp-session:/5327a6bb-8a5d-4614-82eb-4bfab2b1537f\",\"chat\":\"ahp-chat:/0d96e351-afad-4de1-9785-c2622fc9dea3\",\"toolCallId\":\"call_2N1T01BKJYcLLEbszXiYyNKZ\"}"
            },
            "isPty": false,
            "terminalCommandOutput": {
              "text": "To https://github.com/duyghuasgarzade/duyghuasgarzade.github.io.git\r\n   3b904f4..0be64b6  main -> main\r\n"
            },
            "terminalCommandState": {
              "exitCode": 0
            }
          },
          "toolCallId": "call_2N1T01BKJYcLLEbszXiYyNKZ",
          "toolId": "powershell",
          "summary": {
            "kind": "command"
          },
          "startedAt": 1796822654298,
          "completedAt": 1796822670394
        },
        {
          "kind": "thinking",
          "id": "f207130b-47db-405e-8d0c-3a584de66a31",
          "value": "**Verifying task status**\n\nI need to confirm the final status of the task and perhaps log that it's complete. It seems important to make sure everything is wrapped up correctly. I definitely want to ensure I haven’t missed anything crucial before marking it done. But, hmm, should I double-check the details more thoroughly or just trust that everything is in order? I’ll figure it out—I just want to be sure everything is properly recorded!",
          "reasoningTimingSource": "provider",
          "reasoningStartedAt": 1796822673567,
          "reasoningDurationMs": 758,
          "generatedTitle": "Verifying task status"
        },
        {
          "kind": "toolInvocationSerialized",
          "invocationMessage": {
            "value": "Running `git --no-pager status --short --branch`",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "isConfirmed": {
            "type": 1
          },
          "isComplete": true,
          "source": {
            "type": "internal",
            "label": "Built-In"
          },
          "toolSpecificData": {
            "kind": "terminal",
            "commandLine": {
              "original": "git --no-pager status --short --branch"
            },
            "editable": false,
            "intention": "Confirm branch is pushed and clean",
            "language": "shellscript",
            "terminalToolSessionId": "{\"terminal\":\"agenthost-terminal://shell/5327a6bb-8a5d-4614-82eb-4bfab2b1537f/call_HlMXnKbmWQsiJmEm7csvwen1?%7B%22storage%22%3A%22ahp-session%3A%2F5327a6bb-8a5d-4614-82eb-4bfab2b1537f%22%2C%22session%22%3A%22ahp-session%3A%2F5327a6bb-8a5d-4614-82eb-4bfab2b1537f%22%2C%22chat%22%3A%22ahp-chat%3A%2F0d96e351-afad-4de1-9785-c2622fc9dea3%22%2C%22toolCallId%22%3A%22call_HlMXnKbmWQsiJmEm7csvwen1%22%7D\",\"session\":\"ahp-session:/5327a6bb-8a5d-4614-82eb-4bfab2b1537f\"}",
            "terminalCommandUri": {
              "$mid": 1,
              "path": "/5327a6bb-8a5d-4614-82eb-4bfab2b1537f/call_HlMXnKbmWQsiJmEm7csvwen1",
              "scheme": "agenthost-terminal",
              "authority": "shell",
              "query": "{\"storage\":\"ahp-session:/5327a6bb-8a5d-4614-82eb-4bfab2b1537f\",\"session\":\"ahp-session:/5327a6bb-8a5d-4614-82eb-4bfab2b1537f\",\"chat\":\"ahp-chat:/0d96e351-afad-4de1-9785-c2622fc9dea3\",\"toolCallId\":\"call_HlMXnKbmWQsiJmEm7csvwen1\"}"
            },
            "isPty": false,
            "terminalCommandOutput": {
              "text": "## main...origin/main\r\n"
            },
            "terminalCommandState": {
              "exitCode": 0
            }
          },
          "toolCallId": "call_HlMXnKbmWQsiJmEm7csvwen1",
          "toolId": "powershell",
          "summary": {
            "kind": "command"
          },
          "startedAt": 1796822674349,
          "completedAt": 1796822675148
        },
        {
          "kind": "toolInvocationSerialized",
          "invocationMessage": {
            "value": "Running `git --no-pager log --oneline -1`",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "isConfirmed": {
            "type": 1
          },
          "isComplete": true,
          "source": {
            "type": "internal",
            "label": "Built-In"
          },
          "toolSpecificData": {
            "kind": "terminal",
            "commandLine": {
              "original": "git --no-pager log --oneline -1"
            },
            "editable": false,
            "intention": "Confirm latest commit",
            "language": "shellscript",
            "terminalToolSessionId": "{\"terminal\":\"agenthost-terminal://shell/5327a6bb-8a5d-4614-82eb-4bfab2b1537f/call_Eu5laDPmZjTf4aVFyFzWnGWs?%7B%22storage%22%3A%22ahp-session%3A%2F5327a6bb-8a5d-4614-82eb-4bfab2b1537f%22%2C%22session%22%3A%22ahp-session%3A%2F5327a6bb-8a5d-4614-82eb-4bfab2b1537f%22%2C%22chat%22%3A%22ahp-chat%3A%2F0d96e351-afad-4de1-9785-c2622fc9dea3%22%2C%22toolCallId%22%3A%22call_Eu5laDPmZjTf4aVFyFzWnGWs%22%7D\",\"session\":\"ahp-session:/5327a6bb-8a5d-4614-82eb-4bfab2b1537f\"}",
            "terminalCommandUri": {
              "$mid": 1,
              "path": "/5327a6bb-8a5d-4614-82eb-4bfab2b1537f/call_Eu5laDPmZjTf4aVFyFzWnGWs",
              "scheme": "agenthost-terminal",
              "authority": "shell",
              "query": "{\"storage\":\"ahp-session:/5327a6bb-8a5d-4614-82eb-4bfab2b1537f\",\"session\":\"ahp-session:/5327a6bb-8a5d-4614-82eb-4bfab2b1537f\",\"chat\":\"ahp-chat:/0d96e351-afad-4de1-9785-c2622fc9dea3\",\"toolCallId\":\"call_Eu5laDPmZjTf4aVFyFzWnGWs\"}"
            },
            "isPty": false,
            "terminalCommandOutput": {
              "text": "0be64b6 Translate site to English and fix name\r\n"
            },
            "terminalCommandState": {
              "exitCode": 0
            }
          },
          "toolCallId": "call_Eu5laDPmZjTf4aVFyFzWnGWs",
          "toolId": "powershell",
          "summary": {
            "kind": "command"
          },
          "startedAt": 1796822674352,
          "completedAt": 1796822675136
        },
        {
          "value": "Committed and pushed successfully.\n\n- Commit: `0be64b6 Translate site to English and fix name`\n- Branch: `main`\n- Working tree is clean and synced with `origin/main`.",
          "isTrusted": false,
          "supportThemeIcons": false,
          "supportHtml": false
        }
      ],
      "agent": {
        "id": "agent-host-copilotcli",
        "name": "agent-host-copilotcli",
        "fullName": "Copilot",
        "description": "Copilot SDK agent running in the local agent host process",
        "extensionId": {
          "value": "vscode.agent-host",
          "_lower": "vscode.agent-host"
        },
        "extensionPublisherId": "vscode",
        "extensionDisplayName": "Agent Host",
        "isDefault": false,
        "isDynamic": true,
        "isCore": true,
        "metadata": {
          "themeIcon": {
            "id": "copilot"
          }
        },
        "slashCommands": [],
        "locations": [
          "panel"
        ],
        "modes": [
          "agent",
          "ask"
        ],
        "disambiguation": []
      },
      "timestamp": 1796822540939,
      "modelId": "agent-host-copilotcli:auto",
      "modelConfiguration": {
        "tier": "balance",
        "vscode.modelConfiguration.tier.source": "default"
      },
      "modeInfo": {
        "kind": "agent",
        "isBuiltin": true,
        "telemetryModeId": "agent",
        "telemetryModeName": "agent",
        "permissionLevel": "default"
      },
      "responseId": "response_b635e4ab-c314-42b0-8939-e1c2488a6247",
      "result": {
        "timings": {
          "firstProgress": 5151,
          "totalElapsed": 136222
        },
        "details": "Copilot Fusion (mai-code-2-flash) • 0.5 credits"
      },
      "responseMarkdownInfo": [],
      "followups": [],
      "modelState": {
        "value": 1,
        "completedAt": 1796822677258
      },
      "contentReferences": [],
      "codeCitations": [],
      "responseTimestamp": 1796822540939,
      "timeSpentWaiting": 84676,
      "promptTokens": 28461,
      "completionTokens": 1300,
      "lastCallCompletionTokens": 44,
      "latestModelCall": {
        "duration": 1923,
        "outputTokens": 44
      },
      "copilotCredits": 0.522224,
      "modelTotals": [
        {
          "model": "mai-code-2-flash",
          "inputTokens": 247092,
          "cachedTokens": 223744,
          "outputTokens": 1300
        }
      ],
      "sessionCopilotCredits": 0.911606,
      "sessionCopilotCreditsStatus": "complete",
      "elapsedMs": 51643
    },
    {
      "requestId": "request_ba6eddd0-fc5e-48b5-9ba3-e28f709ca38b",
      "message": {
        "parts": [
          {
            "range": {
              "start": 0,
              "endExclusive": 70
            },
            "editorRange": {
              "startLineNumber": 1,
              "startColumn": 1,
              "endLineNumber": 1,
              "endColumn": 71
            },
            "text": "Update index.html: the hero section should show my profile photo from ",
            "kind": "text"
          },
          {
            "range": {
              "start": 70,
              "endExclusive": 124
            },
            "editorRange": {
              "startLineNumber": 1,
              "startColumn": 71,
              "endLineNumber": 1,
              "endColumn": 125
            },
            "text": "#attachment:WhatsApp Image 2026-12-09 at 22.51.18.jpeg",
            "id": "file:///c%3A/Users/duygu/Downloads/WhatsApp%20Image%202026-12-09%20at%2022.51.18.jpeg",
            "fullName": "WhatsApp Image 2026-12-09 at 22.51.18.jpeg",
            "icon": {
              "id": "file-media"
            },
            "isFile": false,
            "isDirectory": false,
            "isAttachmentReference": true,
            "promptTextOverride": "[WhatsApp Image 2026-12-09 at 22.51.18.jpeg](file:///c%3A/Users/duygu/Downloads/WhatsApp%20Image%202026-12-09%20at%2022.51.18.jpeg)",
            "kind": "dynamic"
          },
          {
            "range": {
              "start": 124,
              "endExclusive": 432
            },
            "editorRange": {
              "startLineNumber": 1,
              "startColumn": 125,
              "endLineNumber": 1,
              "endColumn": 433
            },
            "text": " , my name \"Duyghu Asgarzade\", and the line \"Computer Engineering student at ADA University\". Remove the \"DA\" circle placeholder and the generic intro paragraph. Keep the navigation and footer. Make sure the layout is responsive and the photo is cropped to a nice circle or rounded square without stretching.",
            "kind": "text"
          }
        ],
        "text": "Update index.html: the hero section should show my profile photo from #attachment:WhatsApp Image 2026-12-09 at 22.51.18.jpeg , my name \"Duyghu Asgarzade\", and the line \"Computer Engineering student at ADA University\". Remove the \"DA\" circle placeholder and the generic intro paragraph. Keep the navigation and footer. Make sure the layout is responsive and the photo is cropped to a nice circle or rounded square without stretching."
      },
      "variableData": {
        "variables": [
          {
            "id": "file:///c%3A/Users/duygu/Downloads/WhatsApp%20Image%202026-12-09%20at%2022.51.18.jpeg",
            "name": "WhatsApp Image 2026-12-09 at 22.51.18.jpeg",
            "fullName": "/C:/Users/duygu/Downloads/WhatsApp Image 2026-12-09 at 22.51.18.jpeg",
            "value": {
              "$base64": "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"
            },
            "icon": {
              "id": "file-media"
            },
            "kind": "image",
            "isFile": false,
            "isDirectory": false,
            "omittedState": 0,
            "references": [
              {
                "reference": {
                  "$mid": 1,
                  "fsPath": "c:\\Users\\duygu\\Downloads\\WhatsApp Image 2026-12-09 at 22.51.18.jpeg",
                  "_sep": 1,
                  "external": "file:///c%3A/Users/duygu/Downloads/WhatsApp%20Image%202026-12-09%20at%2022.51.18.jpeg",
                  "path": "/C:/Users/duygu/Downloads/WhatsApp Image 2026-12-09 at 22.51.18.jpeg",
                  "scheme": "file"
                },
                "kind": "reference"
              }
            ]
          }
        ]
      },
      "response": [
        {
          "kind": "autoModeResolution",
          "resolved": {
            "id": "gpt-6-luna",
            "name": "gpt-6-luna",
            "reason": "Copilot Fusion selected GPT-6 Luna because it was the best choice out of the models available in your plan."
          },
          "fusion": true
        },
        {
          "value": "I’ll update the hero markup and responsive styling, and copy the supplied photo into the site’s image assets so the page uses a local file.",
          "isTrusted": false,
          "supportThemeIcons": false,
          "supportHtml": false
        },
        {
          "kind": "toolInvocationSerialized",
          "invocationMessage": {
            "value": "Read [](file:///c%3A/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/index.html)",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "pastTenseMessage": {
            "value": "Read [](file:///c%3A/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/index.html)",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "isConfirmed": {
            "type": 1
          },
          "isComplete": true,
          "source": {
            "type": "internal",
            "label": "Built-In"
          },
          "resultDetails": {
            "input": "{\n  \"path\": \"C:\\\\Users\\\\duygu\\\\OneDrive\\\\Dokumente\\\\duyghuasgarzade.github.io\\\\index.html\"\n}",
            "inputLanguage": "json",
            "output": [
              {
                "type": "embed",
                "value": "\ndiff --git a/C:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/index.html b/C:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/index.html\nindex 0000000..0000000 100644\n--- a/C:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/index.html\n+++ b/C:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/index.html\n@@ -1,73 +1,73 @@\n <!DOCTYPE html>\n <html lang=\"en\">\n <head>\n   <meta charset=\"UTF-8\">\n   <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n   <meta name=\"description\" content=\"Duyghu Asgarzade's SITE 1101 personal portfolio.\">\n   <title>Duyghu Asgarzade | Portfolio</title>\n   <link rel=\"stylesheet\" href=\"css/style.css\">\n   <script src=\"js/main.js\" defer></script>\n </head>\n <body>\n   <a class=\"skip-link\" href=\"#main\">Skip to main content</a>\n \n   <header class=\"site-header\">\n     <nav class=\"navigation container\" aria-label=\"Main navigation\">\n       <a class=\"brand\" href=\"index.html\" aria-label=\"Duyghu Asgarzade — home\">DA<span>.</span></a>\n       <button class=\"menu-toggle\" type=\"button\" aria-expanded=\"false\" aria-controls=\"primary-menu\">\n         <span class=\"menu-toggle-label\">Open menu</span>\n         <span class=\"menu-toggle-icon\" aria-hidden=\"true\"></span>\n       </button>\n       <ul class=\"nav-links\" id=\"primary-menu\">\n         <li><a href=\"index.html\" aria-current=\"page\">Home</a></li>\n         <li><a href=\"about.html\">About</a></li>\n         <li><a href=\"projects.html\">Projects</a></li>\n       </ul>\n     </nav>\n   </header>\n \n   <main id=\"main\">\n     <section class=\"hero container\" aria-labelledby=\"hero-title\">\n       <div class=\"hero-content\">\n         <p class=\"eyebrow\"><span class=\"status-dot\" aria-hidden=\"true\"></span> SITE 1101 · Personal Portfolio</p>\n         <h1 id=\"hero-title\">Hi, I'm <span>Duyghu Asgarzade.</span></h1>\n         <p class=\"hero-description\">[Short intro]</p>\n         <div class=\"hero-actions\">\n           <a class=\"button button-primary\" href=\"projects.html\">View my projects <span aria-hidden=\"true\">↗</span></a>\n           <a class=\"text-link\" href=\"about.html\">About me <span aria-hidden=\"true\">→</span></a>\n         </div>\n       </div>\n       <div class=\"hero-art\" aria-hidden=\"true\">\n         <div class=\"orbit orbit-one\"></div>\n         <div class=\"orbit orbit-two\"></div>\n         <div class=\"hero-monogram\">DA</div>\n         <span class=\"art-label art-label-top\">Learn · Create</span>\n         <span class=\"art-label art-label-bottom\">HTML / CSS / JS</span>\n         <span class=\"spark spark-one\">✳</span>\n         <span class=\"spark spark-two\">✦</span>\n       </div>\n     </section>\n \n     <section class=\"intro container\" aria-label=\"About this portfolio\">\n       <span class=\"intro-number\">01 / HOME</span>\n       <p>From simple ideas to meaningful digital experiences — this portfolio captures my <span>learning journey</span>.</p>\n       <span class=\"intro-arrow\" aria-hidden=\"true\">↓</span>\n     </section>\n   </main>\n \n   <footer class=\"site-footer\">\n     <div class=\"footer-content container\">\n       <p>© <span id=\"current-year\">2026</span> Duyghu Asgarzade <span class=\"footer-separator\">·</span> SITE 1101</p>\n       <a class=\"github-link\" href=\"https://github.com/duyghuasgarzade.github.io\" target=\"_blank\" rel=\"noopener noreferrer\">\n         <svg class=\"github-icon\" viewBox=\"0 0 24 24\" role=\"img\" aria-labelledby=\"github-title\">\n           <title id=\"github-title\">GitHub</title>\n           <path fill=\"currentColor\" d=\"M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.08c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.24-1.62-1.24-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 1.7 2.62 1.21 3.26.92.1-.72.39-1.21.71-1.49-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.11-1.45 3.04-1.15 3.04-1.15.61 1.54.23 2.68.12 2.96.71.78 1.14 1.78 1.14 3.01 0 4.29-2.61 5.23-5.1 5.5.4.35.76 1.03.76 2.08v3.05c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z\"/>\n         </svg>\n         <span>GitHub</span>\n         <span class=\"external-arrow\" aria-hidden=\"true\">↗</span>\n       </a>\n     </div>\n   </footer>\n </body>\n </html>\n \n",
                "isText": true,
                "mimeType": "text/plain"
              }
            ],
            "isError": false
          },
          "toolCallId": "call_a83edf6ba9024160823490deba9fb019",
          "toolId": "view",
          "summary": {
            "kind": "read",
            "resources": [
              {
                "uri": {
                  "$mid": 1,
                  "path": "/C:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/index.html",
                  "scheme": "file"
                }
              }
            ]
          },
          "startedAt": 1796842673058,
          "completedAt": 1796842673553
        },
        {
          "kind": "toolInvocationSerialized",
          "invocationMessage": {
            "value": "Read [](file:///c%3A/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/css/style.css)",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "pastTenseMessage": {
            "value": "Read [](file:///c%3A/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/css/style.css)",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "isConfirmed": {
            "type": 1
          },
          "isComplete": true,
          "source": {
            "type": "internal",
            "label": "Built-In"
          },
          "resultDetails": {
            "input": "{\n  \"path\": \"C:\\\\Users\\\\duygu\\\\OneDrive\\\\Dokumente\\\\duyghuasgarzade.github.io\\\\css\\\\style.css\"\n}",
            "inputLanguage": "json",
            "output": [
              {
                "type": "embed",
                "value": "\ndiff --git a/C:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/css/style.css b/C:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/css/style.css\nindex 0000000..0000000 100644\n--- a/C:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/css/style.css\n+++ b/C:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/css/style.css\n@@ -1,503 +1,503 @@\n @import url(\"https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap\");\n \n :root {\n   color-scheme: light;\n   --ink: #17241f;\n   --muted: #64716b;\n   --accent: #c9f36a;\n   --accent-dark: #9ac53e;\n   --paper: #f7f8f3;\n   --line: #e4e9df;\n   font-family: \"DM Sans\", sans-serif;\n   font-synthesis: none;\n   text-rendering: optimizeLegibility;\n }\n \n * {\n   box-sizing: border-box;\n }\n \n html {\n   scroll-behavior: smooth;\n }\n \n body {\n   min-width: 320px;\n   min-height: 100vh;\n   margin: 0;\n   display: flex;\n   flex-direction: column;\n   color: var(--ink);\n   background: var(--paper);\n }\n \n a {\n   color: inherit;\n   text-decoration: none;\n }\n \n .container {\n   width: min(1120px, calc(100% - 48px));\n   margin-inline: auto;\n }\n \n .skip-link {\n   position: absolute;\n   z-index: 5;\n   top: 12px;\n   left: 12px;\n   padding: 10px 14px;\n   transform: translateY(-160%);\n   border-radius: 6px;\n   color: var(--ink);\n   background: var(--accent);\n }\n \n .skip-link:focus {\n   transform: translateY(0);\n }\n \n .site-header {\n   border-bottom: 1px solid var(--line);\n }\n \n .navigation {\n   min-height: 82px;\n   display: flex;\n   align-items: center;\n   justify-content: space-between;\n }\n \n .brand {\n   font-family: \"Manrope\", sans-serif;\n   font-size: 1.55rem;\n   font-weight: 800;\n   letter-spacing: -0.08em;\n }\n \n .brand span {\n   color: var(--accent-dark);\n }\n \n .nav-links {\n   display: flex;\n   align-items: center;\n   gap: 38px;\n   margin: 0;\n   padding: 0;\n   list-style: none;\n }\n \n .nav-links a {\n   color: var(--muted);\n   font-size: 0.9rem;\n   transition: color 160ms ease;\n }\n \n .nav-links a:hover,\n .nav-links a[aria-current=\"page\"] {\n   color: var(--ink);\n }\n \n .nav-links a[aria-current=\"page\"] {\n   font-weight: 700;\n }\n \n .menu-toggle {\n   display: none;\n }\n \n main {\n   flex: 1;\n }\n \n .hero {\n   min-height: 560px;\n   display: grid;\n   grid-template-columns: 1.1fr 0.9fr;\n   align-items: center;\n   gap: 48px;\n   padding-block: 70px;\n }\n \n .hero-content {\n   max-width: 590px;\n }\n \n .eyebrow,\n .intro-number {\n   color: var(--muted);\n   font-size: 0.74rem;\n   font-weight: 700;\n   letter-spacing: 0.12em;\n   text-transform: uppercase;\n }\n \n .eyebrow {\n   display: flex;\n   align-items: center;\n   gap: 10px;\n }\n \n .status-dot {\n   width: 8px;\n   height: 8px;\n   border-radius: 50%;\n   background: var(--accent-dark);\n   box-shadow: 0 0 0 4px #eaf5d5;\n }\n \n h1 {\n   max-width: 610px;\n   margin: 22px 0 18px;\n   font-family: \"Manrope\", sans-serif;\n   font-size: clamp(2.8rem, 6vw, 5rem);\n   font-weight: 700;\n   letter-spacing: -0.075em;\n   line-height: 1.08;\n }\n \n h1 span {\n   color: #769d2f;\n }\n \n .hero-description {\n   max-width: 500px;\n   margin: 0;\n   color: var(--muted);\n   font-size: 1.05rem;\n   line-height: 1.8;\n }\n \n .hero-actions {\n   display: flex;\n   align-items: center;\n   flex-wrap: wrap;\n   gap: 26px;\n   margin-top: 32px;\n }\n \n .button {\n   min-height: 50px;\n   display: inline-flex;\n   align-items: center;\n   justify-content: center;\n   gap: 14px;\n   padding: 0 20px;\n   border-radius: 5px;\n   font-size: 0.9rem;\n   font-weight: 700;\n }\n \n .button-primary {\n   color: var(--ink);\n   background: var(--accent);\n   transition: background 160ms ease, transform 160ms ease;\n }\n \n .button-primary:hover {\n   transform: translateY(-2px);\n   background: #bce957;\n }\n \n .text-link {\n   font-size: 0.9rem;\n   font-weight: 700;\n }\n \n .text-link span {\n   margin-left: 5px;\n }\n \n .hero-art {\n   position: relative;\n   width: min(100%, 410px);\n   aspect-ratio: 1;\n   display: grid;\n   place-items: center;\n   justify-self: end;\n   overflow: hidden;\n   border-radius: 50%;\n   background: #eaf1dd;\n }\n \n .hero-art::before {\n   position: absolute;\n   width: 63%;\n   height: 63%;\n   border-radius: 50%;\n   background: var(--accent);\n   content: \"\";\n }\n \n .hero-monogram {\n   z-index: 1;\n   font-family: \"Manrope\", sans-serif;\n   font-size: clamp(5rem, 14vw, 9.5rem);\n   font-weight: 800;\n   letter-spacing: -0.12em;\n }\n \n .orbit {\n   position: absolute;\n   z-index: 1;\n   width: 76%;\n   height: 76%;\n   border: 1px solid rgba(23, 36, 31, 0.22);\n   border-radius: 50%;\n }\n \n .orbit-two {\n   width: 88%;\n   height: 88%;\n   border-style: dashed;\n   opacity: 0.55;\n }\n \n .art-label {\n   position: absolute;\n   z-index: 2;\n   padding: 9px 13px;\n   border: 1px solid rgba(23, 36, 31, 0.09);\n   border-radius: 3px;\n   background: var(--paper);\n   font-size: 0.72rem;\n   font-weight: 700;\n   letter-spacing: 0.04em;\n }\n \n .art-label-top {\n   top: 17%;\n   right: 3%;\n }\n \n .art-label-bottom {\n   bottom: 17%;\n   left: 1%;\n }\n \n .spark {\n   position: absolute;\n   z-index: 2;\n   color: #769d2f;\n }\n \n .spark-one {\n   top: 23%;\n   left: 18%;\n   font-size: 1.5rem;\n }\n \n .spark-two {\n   right: 17%;\n   bottom: 25%;\n   font-size: 1.7rem;\n }\n \n .intro {\n   min-height: 150px;\n   display: grid;\n   grid-template-columns: 1fr 2fr auto;\n   align-items: center;\n   gap: 40px;\n   border-top: 1px solid var(--line);\n }\n \n .intro-number {\n   font-size: 0.67rem;\n }\n \n .intro p {\n   max-width: 610px;\n   margin: 0;\n   font-family: \"Manrope\", sans-serif;\n   font-size: clamp(1.05rem, 2vw, 1.35rem);\n   font-weight: 600;\n   letter-spacing: -0.035em;\n   line-height: 1.6;\n }\n \n .intro p span {\n   color: #769d2f;\n }\n \n .intro-arrow {\n   font-size: 1.3rem;\n }\n \n .site-footer {\n   border-top: 1px solid var(--line);\n }\n \n .footer-content {\n   min-height: 78px;\n   display: flex;\n   align-items: center;\n   justify-content: space-between;\n   gap: 20px;\n }\n \n .footer-content p {\n   margin: 0;\n   color: var(--muted);\n   font-size: 0.8rem;\n }\n \n .footer-separator {\n   padding-inline: 5px;\n   color: var(--accent-dark);\n }\n \n .github-link {\n   display: inline-flex;\n   align-items: center;\n   gap: 9px;\n   font-size: 0.84rem;\n   font-weight: 700;\n }\n \n .github-icon {\n   width: 20px;\n   height: 20px;\n }\n \n .external-arrow {\n   color: var(--muted);\n }\n \n @media (max-width: 760px) {\n   .container {\n     width: min(100% - 36px, 560px);\n   }\n \n   .navigation {\n     min-height: 72px;\n   }\n \n   .menu-toggle {\n     width: 42px;\n     height: 42px;\n     display: grid;\n     place-items: center;\n     border: 1px solid var(--line);\n     border-radius: 4px;\n     color: var(--ink);\n     background: transparent;\n     cursor: pointer;\n   }\n \n   .menu-toggle-label {\n     position: absolute;\n     width: 1px;\n     height: 1px;\n     overflow: hidden;\n     clip: rect(0, 0, 0, 0);\n     white-space: nowrap;\n     clip-path: inset(50%);\n   }\n \n   .menu-toggle-icon,\n   .menu-toggle-icon::before,\n   .menu-toggle-icon::after {\n     width: 17px;\n     height: 2px;\n     display: block;\n     background: currentColor;\n   }\n \n   .menu-toggle-icon {\n     position: relative;\n   }\n \n   .menu-toggle-icon::before,\n   .menu-toggle-icon::after {\n     position: absolute;\n     left: 0;\n     content: \"\";\n   }\n \n   .menu-toggle-icon::before {\n     top: -6px;\n   }\n \n   .menu-toggle-icon::after {\n     top: 6px;\n   }\n \n   .nav-links {\n     position: absolute;\n     z-index: 3;\n     top: 71px;\n     right: 0;\n     left: 0;\n     display: none;\n     gap: 0;\n     padding: 8px 18px 16px;\n     border-bottom: 1px solid var(--line);\n     background: var(--paper);\n   }\n \n   .nav-links.is-open {\n     display: block;\n   }\n \n   .nav-links li a {\n     display: block;\n     padding: 12px 0;\n   }\n \n   .hero {\n     min-height: 0;\n     grid-template-columns: 1fr;\n     gap: 45px;\n     padding-block: 72px 56px;\n   }\n \n   .hero-art {\n     width: min(78vw, 340px);\n     justify-self: center;\n   }\n \n   .intro {\n     min-height: 0;\n     grid-template-columns: 1fr auto;\n     gap: 16px;\n     padding-block: 28px;\n   }\n \n   .intro p {\n     grid-column: 1 / -1;\n     grid-row: 2;\n   }\n \n   .intro-arrow {\n     grid-column: 2;\n     grid-row: 1;\n   }\n }\n \n @media (max-width: 420px) {\n   .hero-actions {\n     align-items: flex-start;\n     flex-direction: column;\n     gap: 18px;\n   }\n \n   .footer-content {\n     min-height: 86px;\n     align-items: flex-start;\n     justify-content: center;\n     flex-direction: column;\n     gap: 10px;\n   }\n }\n \n @media (prefers-reduced-motion: reduce) {\n   *,\n   *::before,\n   *::after {\n     scroll-behavior: auto !important;\n     transition-duration: 0.01ms !important;\n   }\n }\n \n",
                "isText": true,
                "mimeType": "text/plain"
              }
            ],
            "isError": false
          },
          "toolCallId": "call_54a860541d28412bace3000801a3e3bf",
          "toolId": "view",
          "summary": {
            "kind": "read",
            "resources": [
              {
                "uri": {
                  "$mid": 1,
                  "path": "/C:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/css/style.css",
                  "scheme": "file"
                }
              }
            ]
          },
          "startedAt": 1796842673138,
          "completedAt": 1796842673566
        },
        {
          "kind": "toolInvocationSerialized",
          "invocationMessage": "Check worktree, image assets, and supplied photo",
          "isConfirmed": {
            "type": 4,
            "selectedButton": "allow-once",
            "selectedButtonKind": "approve"
          },
          "isComplete": true,
          "source": {
            "type": "internal",
            "label": "Built-In"
          },
          "toolSpecificData": {
            "kind": "terminal",
            "commandLine": {
              "original": "git --no-pager status --short; Get-ChildItem -Force images | Select-Object Name,Length,LastWriteTime; Test-Path 'C:\\Users\\duygu\\Downloads\\WhatsApp Image 2026-12-09 at 22.51.18.jpeg'; Test-Path 'C:\\Users\\duygu\\AppData\\Roaming\\Code\\agentSessionData\\5327a6bb-8a5d-4614-82eb-4bfab2b1537f\\attachments\\d4657483-b3e2-4fb6-ada6-8f295c3a4122\\WhatsApp Image 2026-12-09 at 22.51.18.jpeg'"
            },
            "editable": false,
            "intention": "Check worktree, image assets, and supplied photo",
            "language": "shellscript",
            "terminalToolSessionId": "{\"terminal\":\"agenthost-terminal://shell/5327a6bb-8a5d-4614-82eb-4bfab2b1537f/call_9d361a92ead84fd8918958941a01b4e3?%7B%22storage%22%3A%22ahp-session%3A%2F5327a6bb-8a5d-4614-82eb-4bfab2b1537f%22%2C%22session%22%3A%22ahp-session%3A%2F5327a6bb-8a5d-4614-82eb-4bfab2b1537f%22%2C%22chat%22%3A%22ahp-chat%3A%2F0d96e351-afad-4de1-9785-c2622fc9dea3%22%2C%22toolCallId%22%3A%22call_9d361a92ead84fd8918958941a01b4e3%22%7D\",\"session\":\"ahp-session:/5327a6bb-8a5d-4614-82eb-4bfab2b1537f\"}",
            "terminalCommandUri": {
              "$mid": 1,
              "path": "/5327a6bb-8a5d-4614-82eb-4bfab2b1537f/call_9d361a92ead84fd8918958941a01b4e3",
              "scheme": "agenthost-terminal",
              "authority": "shell",
              "query": "{\"storage\":\"ahp-session:/5327a6bb-8a5d-4614-82eb-4bfab2b1537f\",\"session\":\"ahp-session:/5327a6bb-8a5d-4614-82eb-4bfab2b1537f\",\"chat\":\"ahp-chat:/0d96e351-afad-4de1-9785-c2622fc9dea3\",\"toolCallId\":\"call_9d361a92ead84fd8918958941a01b4e3\"}"
            },
            "isPty": false,
            "terminalCommandOutput": {
              "text": "?? chat2.md\r\nTrue\r\nTrue\r\n"
            },
            "terminalCommandState": {
              "exitCode": 0
            }
          },
          "toolCallId": "call_9d361a92ead84fd8918958941a01b4e3",
          "toolId": "powershell",
          "summary": {
            "kind": "command"
          },
          "startedAt": 1796842673188,
          "completedAt": 1796842678223
        },
        {
          "kind": "thinking",
          "id": "f34d6609-5bd2-409b-9484-f3ab79a6db7c",
          "value": "**Planning CSS Cleanup**\n\nI’m considering removing unused CSS classes like `.hero-actions` and buttons that are no longer relevant. I'd like to clean up styles that belong to components we’ve already discarded. However, I’m wondering if we should just update the hero styling instead of cleaning everything. Maybe we can keep `.intro` CSS for now, but cleanup feels justified since these classes relate to removed content. I need to be careful about which styles to delete!\n\n**Considering button styles**\n\nI see that some button styles are no longer being used and could be removed since there’s no visible use for them. This might feel unnecessary since they’re directly associated with elements being removed. While cleanup is beneficial, I’m wondering if the removal of existing CTA buttons is intended. It doesn’t seem explicit from the request? Overall, I think it’s a good idea to clarify the intent regarding those CTA buttons before proceeding.",
          "reasoningTimingSource": "provider",
          "reasoningStartedAt": 1796842682730,
          "reasoningDurationMs": 4779
        },
        {
          "kind": "toolInvocationSerialized",
          "presentation": "hidden",
          "invocationMessage": {
            "value": "Edit [](file:///c%3A/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/index.html)",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "pastTenseMessage": {
            "value": "Edit [](file:///c%3A/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/index.html)",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "isConfirmed": {
            "type": 1
          },
          "isComplete": true,
          "source": {
            "type": "internal",
            "label": "Built-In"
          },
          "toolCallId": "custom_call_e3af54e5aec14373aa71525a7d250761",
          "toolId": "apply_patch",
          "summary": {
            "kind": "edit",
            "resources": [
              {
                "uri": {
                  "$mid": 1,
                  "external": "file:///c%3A/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/index.html",
                  "path": "/c:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/index.html",
                  "scheme": "file"
                }
              }
            ]
          },
          "startedAt": 1796842687542,
          "completedAt": 1796842690535
        },
        {
          "kind": "externalEdit",
          "uri": {
            "$mid": 1,
            "fsPath": "c:\\Users\\duygu\\OneDrive\\Dokumente\\duyghuasgarzade.github.io\\index.html",
            "_sep": 1,
            "external": "file:///c%3A/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/index.html",
            "path": "/c:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/index.html",
            "scheme": "file"
          },
          "editKind": "edit",
          "beforeContentUri": {
            "$mid": 1,
            "path": "/c:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/index.html",
            "scheme": "vscode-agent-host",
            "authority": "local",
            "query": "_ah=eyJzY2hlbWUiOiJzZXNzaW9uLWRiIiwicXVlcnkiOiJ7XCJzZXNzaW9uVXJpXCI6XCJhaHAtc2Vzc2lvbjovNTMyN2E2YmItOGE1ZC00NjE0LTgyZWItNGJmYWIyYjE1MzdmXCIsXCJ0b29sQ2FsbElkXCI6XCJjdXN0b21fY2FsbF9lM2FmNTRlNWFlYzE0MzczYWE3MTUyNWE3ZDI1MDc2MVwiLFwiZmlsZVBhdGhcIjpcImM6XFxcXFVzZXJzXFxcXGR1eWd1XFxcXE9uZURyaXZlXFxcXERva3VtZW50ZVxcXFxkdXlnaHVhc2dhcnphZGUuZ2l0aHViLmlvXFxcXGluZGV4Lmh0bWxcIixcInBhcnRcIjpcImJlZm9yZVwifSIsImNvbnRlbnRSZWYiOnRydWUsImZpbGVVcmkiOiJmaWxlOi8vL2MlM0EvVXNlcnMvZHV5Z3UvT25lRHJpdmUvRG9rdW1lbnRlL2R1eWdodWFzZ2FyemFkZS5naXRodWIuaW8vaW5kZXguaHRtbCJ9"
          },
          "afterContentUri": {
            "$mid": 1,
            "path": "/c:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/index.html",
            "scheme": "vscode-agent-host",
            "authority": "local",
            "query": "_ah=eyJzY2hlbWUiOiJzZXNzaW9uLWRiIiwicXVlcnkiOiJ7XCJzZXNzaW9uVXJpXCI6XCJhaHAtc2Vzc2lvbjovNTMyN2E2YmItOGE1ZC00NjE0LTgyZWItNGJmYWIyYjE1MzdmXCIsXCJ0b29sQ2FsbElkXCI6XCJjdXN0b21fY2FsbF9lM2FmNTRlNWFlYzE0MzczYWE3MTUyNWE3ZDI1MDc2MVwiLFwiZmlsZVBhdGhcIjpcImM6XFxcXFVzZXJzXFxcXGR1eWd1XFxcXE9uZURyaXZlXFxcXERva3VtZW50ZVxcXFxkdXlnaHVhc2dhcnphZGUuZ2l0aHViLmlvXFxcXGluZGV4Lmh0bWxcIixcInBhcnRcIjpcImFmdGVyXCJ9IiwiY29udGVudFJlZiI6dHJ1ZSwiZmlsZVVyaSI6ImZpbGU6Ly8vYyUzQS9Vc2Vycy9kdXlndS9PbmVEcml2ZS9Eb2t1bWVudGUvZHV5Z2h1YXNnYXJ6YWRlLmdpdGh1Yi5pby9pbmRleC5odG1sIn0"
          },
          "diff": {
            "added": 9,
            "removed": 22
          },
          "undoStopId": "custom_call_e3af54e5aec14373aa71525a7d250761"
        },
        {
          "kind": "toolInvocationSerialized",
          "presentation": "hidden",
          "invocationMessage": {
            "value": "Edit [](file:///c%3A/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/css/style.css)",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "pastTenseMessage": {
            "value": "Edit [](file:///c%3A/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/css/style.css)",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "isConfirmed": {
            "type": 1
          },
          "isComplete": true,
          "source": {
            "type": "internal",
            "label": "Built-In"
          },
          "toolCallId": "custom_call_a980f70b9dc8452b8537cba66ddcbb2b",
          "toolId": "apply_patch",
          "summary": {
            "kind": "edit",
            "resources": [
              {
                "uri": {
                  "$mid": 1,
                  "external": "file:///c%3A/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/css/style.css",
                  "path": "/c:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/css/style.css",
                  "scheme": "file"
                }
              }
            ]
          },
          "startedAt": 1796842691012,
          "completedAt": 1796842701066
        },
        {
          "kind": "externalEdit",
          "uri": {
            "$mid": 1,
            "fsPath": "c:\\Users\\duygu\\OneDrive\\Dokumente\\duyghuasgarzade.github.io\\css\\style.css",
            "_sep": 1,
            "external": "file:///c%3A/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/css/style.css",
            "path": "/c:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/css/style.css",
            "scheme": "file"
          },
          "editKind": "edit",
          "beforeContentUri": {
            "$mid": 1,
            "external": "vscode-agent-host://local/c%3A/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/css/style.css?_ah%3DeyJzY2hlbWUiOiJzZXNzaW9uLWRiIiwicXVlcnkiOiJ7XCJzZXNzaW9uVXJpXCI6XCJhaHAtc2Vzc2lvbjovNTMyN2E2YmItOGE1ZC00NjE0LTgyZWItNGJmYWIyYjE1MzdmXCIsXCJ0b29sQ2FsbElkXCI6XCJjdXN0b21fY2FsbF9hOTgwZjcwYjlkYzg0NTJiODUzN2NiYTY2ZGRjYmIyYlwiLFwiZmlsZVBhdGhcIjpcImM6XFxcXFVzZXJzXFxcXGR1eWd1XFxcXE9uZURyaXZlXFxcXERva3VtZW50ZVxcXFxkdXlnaHVhc2dhcnphZGUuZ2l0aHViLmlvXFxcXGNzc1xcXFxzdHlsZS5jc3NcIixcInBhcnRcIjpcImJlZm9yZVwifSIsImNvbnRlbnRSZWYiOnRydWUsImZpbGVVcmkiOiJmaWxlOi8vL2MlM0EvVXNlcnMvZHV5Z3UvT25lRHJpdmUvRG9rdW1lbnRlL2R1eWdodWFzZ2FyemFkZS5naXRodWIuaW8vY3NzL3N0eWxlLmNzcyJ9",
            "path": "/c:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/css/style.css",
            "scheme": "vscode-agent-host",
            "authority": "local",
            "query": "_ah=eyJzY2hlbWUiOiJzZXNzaW9uLWRiIiwicXVlcnkiOiJ7XCJzZXNzaW9uVXJpXCI6XCJhaHAtc2Vzc2lvbjovNTMyN2E2YmItOGE1ZC00NjE0LTgyZWItNGJmYWIyYjE1MzdmXCIsXCJ0b29sQ2FsbElkXCI6XCJjdXN0b21fY2FsbF9hOTgwZjcwYjlkYzg0NTJiODUzN2NiYTY2ZGRjYmIyYlwiLFwiZmlsZVBhdGhcIjpcImM6XFxcXFVzZXJzXFxcXGR1eWd1XFxcXE9uZURyaXZlXFxcXERva3VtZW50ZVxcXFxkdXlnaHVhc2dhcnphZGUuZ2l0aHViLmlvXFxcXGNzc1xcXFxzdHlsZS5jc3NcIixcInBhcnRcIjpcImJlZm9yZVwifSIsImNvbnRlbnRSZWYiOnRydWUsImZpbGVVcmkiOiJmaWxlOi8vL2MlM0EvVXNlcnMvZHV5Z3UvT25lRHJpdmUvRG9rdW1lbnRlL2R1eWdodWFzZ2FyemFkZS5naXRodWIuaW8vY3NzL3N0eWxlLmNzcyJ9"
          },
          "afterContentUri": {
            "$mid": 1,
            "external": "vscode-agent-host://local/c%3A/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/css/style.css?_ah%3DeyJzY2hlbWUiOiJzZXNzaW9uLWRiIiwicXVlcnkiOiJ7XCJzZXNzaW9uVXJpXCI6XCJhaHAtc2Vzc2lvbjovNTMyN2E2YmItOGE1ZC00NjE0LTgyZWItNGJmYWIyYjE1MzdmXCIsXCJ0b29sQ2FsbElkXCI6XCJjdXN0b21fY2FsbF9hOTgwZjcwYjlkYzg0NTJiODUzN2NiYTY2ZGRjYmIyYlwiLFwiZmlsZVBhdGhcIjpcImM6XFxcXFVzZXJzXFxcXGR1eWd1XFxcXE9uZURyaXZlXFxcXERva3VtZW50ZVxcXFxkdXlnaHVhc2dhcnphZGUuZ2l0aHViLmlvXFxcXGNzc1xcXFxzdHlsZS5jc3NcIixcInBhcnRcIjpcImFmdGVyXCJ9IiwiY29udGVudFJlZiI6dHJ1ZSwiZmlsZVVyaSI6ImZpbGU6Ly8vYyUzQS9Vc2Vycy9kdXlndS9PbmVEcml2ZS9Eb2t1bWVudGUvZHV5Z2h1YXNnYXJ6YWRlLmdpdGh1Yi5pby9jc3Mvc3R5bGUuY3NzIn0",
            "path": "/c:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/css/style.css",
            "scheme": "vscode-agent-host",
            "authority": "local",
            "query": "_ah=eyJzY2hlbWUiOiJzZXNzaW9uLWRiIiwicXVlcnkiOiJ7XCJzZXNzaW9uVXJpXCI6XCJhaHAtc2Vzc2lvbjovNTMyN2E2YmItOGE1ZC00NjE0LTgyZWItNGJmYWIyYjE1MzdmXCIsXCJ0b29sQ2FsbElkXCI6XCJjdXN0b21fY2FsbF9hOTgwZjcwYjlkYzg0NTJiODUzN2NiYTY2ZGRjYmIyYlwiLFwiZmlsZVBhdGhcIjpcImM6XFxcXFVzZXJzXFxcXGR1eWd1XFxcXE9uZURyaXZlXFxcXERva3VtZW50ZVxcXFxkdXlnaHVhc2dhcnphZGUuZ2l0aHViLmlvXFxcXGNzc1xcXFxzdHlsZS5jc3NcIixcInBhcnRcIjpcImFmdGVyXCJ9IiwiY29udGVudFJlZiI6dHJ1ZSwiZmlsZVVyaSI6ImZpbGU6Ly8vYyUzQS9Vc2Vycy9kdXlndS9PbmVEcml2ZS9Eb2t1bWVudGUvZHV5Z2h1YXNnYXJ6YWRlLmdpdGh1Yi5pby9jc3Mvc3R5bGUuY3NzIn0"
          },
          "diff": {
            "added": 22,
            "removed": 209
          },
          "undoStopId": "custom_call_a980f70b9dc8452b8537cba66ddcbb2b"
        },
        {
          "kind": "thinking",
          "id": "dd2bb83e-b32f-49a7-bac9-0289e10465af",
          "value": "**Executing file operations**\n\nI need to make a copy and verify it. I’m considering using PowerShell to copy the original file to the images folder. I might use the command `Copy-Item` for this, ensuring the source path is valid. It seems like I'll need to check metadata, maybe using SHA for verification. After copying, I might want to inspect the structure, possibly by using HTMLParser in Python, depending on what I find.",
          "reasoningTimingSource": "provider",
          "reasoningStartedAt": 1796842701824,
          "reasoningDurationMs": 1285,
          "generatedTitle": "Executing file operations"
        },
        {
          "kind": "toolInvocationSerialized",
          "invocationMessage": "Copy profile photo into site assets",
          "isConfirmed": {
            "type": 4,
            "selectedButton": "allow-once",
            "selectedButtonKind": "approve"
          },
          "isComplete": true,
          "source": {
            "type": "internal",
            "label": "Built-In"
          },
          "toolSpecificData": {
            "kind": "terminal",
            "commandLine": {
              "original": "Copy-Item -LiteralPath 'C:\\Users\\duygu\\Downloads\\WhatsApp Image 2026-12-09 at 22.51.18.jpeg' -Destination 'images\\profile-photo.jpeg'; Get-Item 'images\\profile-photo.jpeg' | Select-Object FullName,Length"
            },
            "editable": false,
            "intention": "Copy profile photo into site assets",
            "language": "shellscript",
            "terminalToolSessionId": "{\"terminal\":\"agenthost-terminal://shell/5327a6bb-8a5d-4614-82eb-4bfab2b1537f/call_492a605de95d476d8ad51efa791c45c8?%7B%22storage%22%3A%22ahp-session%3A%2F5327a6bb-8a5d-4614-82eb-4bfab2b1537f%22%2C%22session%22%3A%22ahp-session%3A%2F5327a6bb-8a5d-4614-82eb-4bfab2b1537f%22%2C%22chat%22%3A%22ahp-chat%3A%2F0d96e351-afad-4de1-9785-c2622fc9dea3%22%2C%22toolCallId%22%3A%22call_492a605de95d476d8ad51efa791c45c8%22%7D\",\"session\":\"ahp-session:/5327a6bb-8a5d-4614-82eb-4bfab2b1537f\"}",
            "terminalCommandUri": {
              "$mid": 1,
              "path": "/5327a6bb-8a5d-4614-82eb-4bfab2b1537f/call_492a605de95d476d8ad51efa791c45c8",
              "scheme": "agenthost-terminal",
              "authority": "shell",
              "query": "{\"storage\":\"ahp-session:/5327a6bb-8a5d-4614-82eb-4bfab2b1537f\",\"session\":\"ahp-session:/5327a6bb-8a5d-4614-82eb-4bfab2b1537f\",\"chat\":\"ahp-chat:/0d96e351-afad-4de1-9785-c2622fc9dea3\",\"toolCallId\":\"call_492a605de95d476d8ad51efa791c45c8\"}"
            },
            "isPty": false,
            "terminalCommandOutput": {
              "text": "\r\nFullName                                                                              Length\r\n--------                                                                              ------\r\nC:\\Users\\duygu\\OneDrive\\Dokumente\\duyghuasgarzade.github.io\\images\\profile-photo.jpeg 584804\r\n\r\n\r\n"
            },
            "terminalCommandState": {
              "exitCode": 0
            }
          },
          "toolCallId": "call_492a605de95d476d8ad51efa791c45c8",
          "toolId": "powershell",
          "summary": {
            "kind": "command"
          },
          "startedAt": 1796842703174,
          "completedAt": 1796842708877
        },
        {
          "kind": "thinking",
          "id": "43a5b231-ab3a-441e-82e2-dc8336d712e1",
          "value": "**Verifying CSS and Browser Tools**\n\nI need to verify the CSS and markup. Maybe browser tools would help with visual checks, especially since the user is focused on responsiveness. I'll want to look into those browser tools first, as we might be dealing with a simple static package with no server involved. \n\nIf it seems beneficial, I can capture a page screenshot. However, the user emphasized the importance of ensuring responsiveness. Verifying CSS media rules and doing visual validation would be valuable front-end tasks.",
          "reasoningTimingSource": "provider",
          "reasoningStartedAt": 1796842711841,
          "reasoningDurationMs": 1031,
          "generatedTitle": "Verifying CSS and Browser Tools"
        },
        {
          "value": "The hero now has the requested name and student line, and the photo is stored locally with `object-fit: cover`. I’m checking the page structure, responsive rules, and image asset next.",
          "isTrusted": false,
          "supportThemeIcons": false,
          "supportHtml": false
        },
        {
          "kind": "toolInvocationSerialized",
          "invocationMessage": "Verify photo hero content and responsive styles",
          "isConfirmed": {
            "type": 4,
            "selectedButton": "allow-once",
            "selectedButtonKind": "approve"
          },
          "isComplete": true,
          "source": {
            "type": "internal",
            "label": "Built-In"
          },
          "toolSpecificData": {
            "kind": "terminal",
            "commandLine": {
              "original": "$html = Get-Content -Raw index.html; $css = Get-Content -Raw css\\style.css; $image = Get-Item images\\profile-photo.jpeg; $checks = @($html.Contains('<html lang=\"en\">'), $html.Contains('Duyghu Asgarzade'), $html.Contains('Computer Engineering student at ADA University'), $html.Contains('src=\"images/profile-photo.jpeg\"'), $html.Contains('alt=\"Duyghu Asgarzade\"'), -not $html.Contains('hero-monogram'), -not $html.Contains('learning journey'), $css.Contains('object-fit: cover;'), $css.Contains('aspect-ratio: 4 / 5;'), $css.Contains('@media (max-width: 760px)'), ($image.Length -gt 0)); if ($checks -contains $false) { throw 'A profile hero, responsive CSS, or image asset check failed.' }; Write-Output 'Profile content, local image, crop behavior, and mobile layout verified.'"
            },
            "editable": false,
            "intention": "Verify photo hero content and responsive styles",
            "language": "shellscript",
            "terminalToolSessionId": "{\"terminal\":\"agenthost-terminal://shell/5327a6bb-8a5d-4614-82eb-4bfab2b1537f/call_499e46dbc6af4a0f8a9c33ed8b2cafe1?%7B%22storage%22%3A%22ahp-session%3A%2F5327a6bb-8a5d-4614-82eb-4bfab2b1537f%22%2C%22session%22%3A%22ahp-session%3A%2F5327a6bb-8a5d-4614-82eb-4bfab2b1537f%22%2C%22chat%22%3A%22ahp-chat%3A%2F0d96e351-afad-4de1-9785-c2622fc9dea3%22%2C%22toolCallId%22%3A%22call_499e46dbc6af4a0f8a9c33ed8b2cafe1%22%7D\",\"session\":\"ahp-session:/5327a6bb-8a5d-4614-82eb-4bfab2b1537f\"}",
            "terminalCommandUri": {
              "$mid": 1,
              "path": "/5327a6bb-8a5d-4614-82eb-4bfab2b1537f/call_499e46dbc6af4a0f8a9c33ed8b2cafe1",
              "scheme": "agenthost-terminal",
              "authority": "shell",
              "query": "{\"storage\":\"ahp-session:/5327a6bb-8a5d-4614-82eb-4bfab2b1537f\",\"session\":\"ahp-session:/5327a6bb-8a5d-4614-82eb-4bfab2b1537f\",\"chat\":\"ahp-chat:/0d96e351-afad-4de1-9785-c2622fc9dea3\",\"toolCallId\":\"call_499e46dbc6af4a0f8a9c33ed8b2cafe1\"}"
            },
            "isPty": false,
            "terminalCommandOutput": {
              "text": "Profile content, local image, crop behavior, and mobile layout verified.\r\n"
            },
            "terminalCommandState": {
              "exitCode": 0
            }
          },
          "toolCallId": "call_499e46dbc6af4a0f8a9c33ed8b2cafe1",
          "toolId": "powershell",
          "summary": {
            "kind": "command"
          },
          "startedAt": 1796842713911,
          "completedAt": 1796842718456
        },
        {
          "kind": "toolInvocationSerialized",
          "invocationMessage": {
            "value": "Running `git --no-pager diff --check; git --no-pager status --short; git --no-pager di...`",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "isConfirmed": {
            "type": 1
          },
          "isComplete": true,
          "source": {
            "type": "internal",
            "label": "Built-In"
          },
          "toolSpecificData": {
            "kind": "terminal",
            "commandLine": {
              "original": "git --no-pager diff --check; git --no-pager status --short; git --no-pager diff --stat; git --no-pager diff -- index.html css/style.css"
            },
            "editable": false,
            "intention": "Check whitespace and review source changes",
            "language": "shellscript",
            "terminalToolSessionId": "{\"terminal\":\"agenthost-terminal://shell/5327a6bb-8a5d-4614-82eb-4bfab2b1537f/call_af4891d9b28a4b8991f8d46409df45c1?%7B%22storage%22%3A%22ahp-session%3A%2F5327a6bb-8a5d-4614-82eb-4bfab2b1537f%22%2C%22session%22%3A%22ahp-session%3A%2F5327a6bb-8a5d-4614-82eb-4bfab2b1537f%22%2C%22chat%22%3A%22ahp-chat%3A%2F0d96e351-afad-4de1-9785-c2622fc9dea3%22%2C%22toolCallId%22%3A%22call_af4891d9b28a4b8991f8d46409df45c1%22%7D\",\"session\":\"ahp-session:/5327a6bb-8a5d-4614-82eb-4bfab2b1537f\"}",
            "terminalCommandUri": {
              "$mid": 1,
              "path": "/5327a6bb-8a5d-4614-82eb-4bfab2b1537f/call_af4891d9b28a4b8991f8d46409df45c1",
              "scheme": "agenthost-terminal",
              "authority": "shell",
              "query": "{\"storage\":\"ahp-session:/5327a6bb-8a5d-4614-82eb-4bfab2b1537f\",\"session\":\"ahp-session:/5327a6bb-8a5d-4614-82eb-4bfab2b1537f\",\"chat\":\"ahp-chat:/0d96e351-afad-4de1-9785-c2622fc9dea3\",\"toolCallId\":\"call_af4891d9b28a4b8991f8d46409df45c1\"}"
            },
            "isPty": false,
            "terminalCommandOutput": {
              "text": " M css/style.css\r\n M index.html\r\n?? chat2.md\r\n?? images/\r\n css/style.css | 229 ++++++----------------------------------------------------\r\n index.html    |  31 +++-----\r\n 2 files changed, 30 insertions(+), 230 deletions(-)\r\ndiff --git a/css/style.css b/css/style.css\r\nindex 2ede7f6..1d50a38 100644\r\n--- a/css/style.css\r\n+++ b/css/style.css\r\n@@ -114,42 +114,19 @@ main {\r\n .hero {\r\n   min-height: 560px;\r\n   display: grid;\r\n-  grid-template-columns: 1.1fr 0.9fr;\r\n+  grid-template-columns: 1fr 0.85fr;\r\n   align-items: center;\r\n-  gap: 48px;\r\n+  gap: 72px;\r\n   padding-block: 70px;\r\n }\r\n \r\n .hero-content {\r\n-  max-width: 590px;\r\n-}\r\n-\r\n-.eyebrow,\r\n-.intro-number {\r\n-  color: var(--muted);\r\n-  font-size: 0.74rem;\r\n-  font-weight: 700;\r\n-  letter-spacing: 0.12em;\r\n-  text-transform: uppercase;\r\n-}\r\n-\r\n-.eyebrow {\r\n-  display: flex;\r\n-  align-items: center;\r\n-  gap: 10px;\r\n-}\r\n-\r\n-.status-dot {\r\n-  width: 8px;\r\n-  height: 8px;\r\n-  border-radius: 50%;\r\n-  background: var(--accent-dark);\r\n-  box-shadow: 0 0 0 4px #eaf5d5;\r\n+  max-width: 600px;\r\n }\r\n \r\n h1 {\r\n   max-width: 610px;\r\n-  margin: 22px 0 18px;\r\n+  margin: 0 0 18px;\r\n   font-family: \"Manrope\", sans-serif;\r\n   font-size: clamp(2.8rem, 6vw, 5rem);\r\n   font-weight: 700;\r\n@@ -165,164 +142,17 @@ h1 span {\r\n   max-width: 500px;\r\n   margin: 0;\r\n   color: var(--muted);\r\n-  font-size: 1.05rem;\r\n-  line-height: 1.8;\r\n-}\r\n-\r\n-.hero-actions {\r\n-  display: flex;\r\n-  align-items: center;\r\n-  flex-wrap: wrap;\r\n-  gap: 26px;\r\n-  margin-top: 32px;\r\n-}\r\n-\r\n-.button {\r\n-  min-height: 50px;\r\n-  display: inline-flex;\r\n-  align-items: center;\r\n-  justify-content: center;\r\n-  gap: 14px;\r\n-  padding: 0 20px;\r\n-  border-radius: 5px;\r\n-  font-size: 0.9rem;\r\n-  font-weight: 700;\r\n-}\r\n-\r\n-.button-primary {\r\n-  color: var(--ink);\r\n-  background: var(--accent);\r\n-  transition: background 160ms ease, transform 160ms ease;\r\n-}\r\n-\r\n-.button-primary:hover {\r\n-  transform: translateY(-2px);\r\n-  background: #bce957;\r\n-}\r\n-\r\n-.text-link {\r\n-  font-size: 0.9rem;\r\n-  font-weight: 700;\r\n-}\r\n-\r\n-.text-link span {\r\n-  margin-left: 5px;\r\n+  font-size: clamp(1.05rem, 2vw, 1.3rem);\r\n+  line-height: 1.7;\r\n }\r\n \r\n-.hero-art {\r\n-  position: relative;\r\n-  width: min(100%, 410px);\r\n-  aspect-ratio: 1;\r\n-  display: grid;\r\n-  place-items: center;\r\n+.hero-photo {\r\n+  width: min(100%, 390px);\r\n+  aspect-ratio: 4 / 5;\r\n   justify-self: end;\r\n-  overflow: hidden;\r\n-  border-radius: 50%;\r\n-  background: #eaf1dd;\r\n-}\r\n-\r\n-.hero-art::before {\r\n-  position: absolute;\r\n-  width: 63%;\r\n-  height: 63%;\r\n-  border-radius: 50%;\r\n-  background: var(--accent);\r\n-  content: \"\";\r\n-}\r\n-\r\n-.hero-monogram {\r\n-  z-index: 1;\r\n-  font-family: \"Manrope\", sans-serif;\r\n-  font-size: clamp(5rem, 14vw, 9.5rem);\r\n-  font-weight: 800;\r\n-  letter-spacing: -0.12em;\r\n-}\r\n-\r\n-.orbit {\r\n-  position: absolute;\r\n-  z-index: 1;\r\n-  width: 76%;\r\n-  height: 76%;\r\n-  border: 1px solid rgba(23, 36, 31, 0.22);\r\n-  border-radius: 50%;\r\n-}\r\n-\r\n-.orbit-two {\r\n-  width: 88%;\r\n-  height: 88%;\r\n-  border-style: dashed;\r\n-  opacity: 0.55;\r\n-}\r\n-\r\n-.art-label {\r\n-  position: absolute;\r\n-  z-index: 2;\r\n-  padding: 9px 13px;\r\n-  border: 1px solid rgba(23, 36, 31, 0.09);\r\n-  border-radius: 3px;\r\n-  background: var(--paper);\r\n-  font-size: 0.72rem;\r\n-  font-weight: 700;\r\n-  letter-spacing: 0.04em;\r\n-}\r\n-\r\n-.art-label-top {\r\n-  top: 17%;\r\n-  right: 3%;\r\n-}\r\n-\r\n-.art-label-bottom {\r\n-  bottom: 17%;\r\n-  left: 1%;\r\n-}\r\n-\r\n-.spark {\r\n-  position: absolute;\r\n-  z-index: 2;\r\n-  color: #769d2f;\r\n-}\r\n-\r\n-.spark-one {\r\n-  top: 23%;\r\n-  left: 18%;\r\n-  font-size: 1.5rem;\r\n-}\r\n-\r\n-.spark-two {\r\n-  right: 17%;\r\n-  bottom: 25%;\r\n-  font-size: 1.7rem;\r\n-}\r\n-\r\n-.intro {\r\n-  min-height: 150px;\r\n-  display: grid;\r\n-  grid-template-columns: 1fr 2fr auto;\r\n-  align-items: center;\r\n-  gap: 40px;\r\n-  border-top: 1px solid var(--line);\r\n-}\r\n-\r\n-.intro-number {\r\n-  font-size: 0.67rem;\r\n-}\r\n-\r\n-.intro p {\r\n-  max-width: 610px;\r\n-  margin: 0;\r\n-  font-family: \"Manrope\", sans-serif;\r\n-  font-size: clamp(1.05rem, 2vw, 1.35rem);\r\n-  font-weight: 600;\r\n-  letter-spacing: -0.035em;\r\n-  line-height: 1.6;\r\n-}\r\n-\r\n-.intro p span {\r\n-  color: #769d2f;\r\n-}\r\n-\r\n-.intro-arrow {\r\n-  font-size: 1.3rem;\r\n+  border-radius: 24px;\r\n+  object-fit: cover;\r\n+  object-position: center 48%;\r\n }\r\n \r\n .site-footer {\r\n@@ -449,40 +279,23 @@ h1 span {\r\n   .hero {\r\n     min-height: 0;\r\n     grid-template-columns: 1fr;\r\n-    gap: 45px;\r\n-    padding-block: 72px 56px;\r\n+    justify-items: center;\r\n+    gap: 36px;\r\n+    padding-block: 64px 56px;\r\n   }\r\n \r\n-  .hero-art {\r\n-    width: min(78vw, 340px);\r\n-    justify-self: center;\r\n-  }\r\n-\r\n-  .intro {\r\n-    min-height: 0;\r\n-    grid-template-columns: 1fr auto;\r\n-    gap: 16px;\r\n-    padding-block: 28px;\r\n-  }\r\n-\r\n-  .intro p {\r\n-    grid-column: 1 / -1;\r\n-    grid-row: 2;\r\n+  .hero-content {\r\n+    width: 100%;\r\n+    text-align: center;\r\n   }\r\n \r\n-  .intro-arrow {\r\n-    grid-column: 2;\r\n-    grid-row: 1;\r\n+  .hero-photo {\r\n+    width: min(82vw, 360px);\r\n+    justify-self: center;\r\n   }\r\n }\r\n \r\n @media (max-width: 420px) {\r\n-  .hero-actions {\r\n-    align-items: flex-start;\r\n-    flex-direction: column;\r\n-    gap: 18px;\r\n-  }\r\n-\r\n   .footer-content {\r\n     min-height: 86px;\r\n     align-items: flex-start;\r\ndiff --git a/index.html b/index.html\r\nindex e2fc741..6a91297 100644\r\n--- a/index.html\r\n+++ b/index.html\r\n@@ -29,29 +29,16 @@\r\n   <main id=\"main\">\r\n     <section class=\"hero container\" aria-labelledby=\"hero-title\">\r\n       <div class=\"hero-content\">\r\n-        <p class=\"eyebrow\"><span class=\"status-dot\" aria-hidden=\"true\"></span> SITE 1101 · Personal Portfolio</p>\r\n-        <h1 id=\"hero-title\">Hi, I'm <span>Duyghu Asgarzade.</span></h1>\r\n-        <p class=\"hero-description\">[Short intro]</p>\r\n-        <div class=\"hero-actions\">\r\n-          <a class=\"button button-primary\" href=\"projects.html\">View my projects <span aria-hidden=\"true\">↗</span></a>\r\n-          <a class=\"text-link\" href=\"about.html\">About me <span aria-hidden=\"true\">→</span></a>\r\n-        </div>\r\n+        <h1 id=\"hero-title\">Duyghu Asgarzade</h1>\r\n+        <p class=\"hero-description\">Computer Engineering student at ADA University</p>\r\n       </div>\r\n-      <div class=\"hero-art\" aria-hidden=\"true\">\r\n-        <div class=\"orbit orbit-one\"></div>\r\n-        <div class=\"orbit orbit-two\"></div>\r\n-        <div class=\"hero-monogram\">DA</div>\r\n-        <span class=\"art-label art-label-top\">Learn · Create</span>\r\n-        <span class=\"art-label art-label-bottom\">HTML / CSS / JS</span>\r\n-        <span class=\"spark spark-one\">✳</span>\r\n-        <span class=\"spark spark-two\">✦</span>\r\n-      </div>\r\n-    </section>\r\n-\r\n-    <section class=\"intro container\" aria-label=\"About this portfolio\">\r\n-      <span class=\"intro-number\">01 / HOME</span>\r\n-      <p>From simple ideas to meaningful digital experiences — this portfolio captures my <span>learning journey</span>.</p>\r\n-      <span class=\"intro-arrow\" aria-hidden=\"true\">↓</span>\r\n+      <img\r\n+        class=\"hero-photo\"\r\n+        src=\"images/profile-photo.jpeg\"\r\n+        alt=\"Duyghu Asgarzade\"\r\n+        width=\"768\"\r\n+        height=\"1024\"\r\n+      >\r\n     </section>\r\n   </main>\r\n \r\n"
            },
            "terminalCommandState": {
              "exitCode": 0
            }
          },
          "toolCallId": "call_af4891d9b28a4b8991f8d46409df45c1",
          "toolId": "powershell",
          "summary": {
            "kind": "command"
          },
          "startedAt": 1796842713952,
          "completedAt": 1796842717283
        },
        {
          "kind": "thinking",
          "id": "bf38b55b-ccc5-4029-ba36-80de76c82036",
          "value": "**Reviewing CSS Changes**\n\nI'm noticing that 229 lines were removed from the CSS, mostly old text art, which is fine. Interestingly, the h1 span styles are still present, even though the span itself is gone—no harm done there. The user mentioned removing the \"DA circle placeholder,\" and that was executed, but the brand letters in the navigation were kept as requested. I’ll need to test the HTML parsing and metadata dimensions. It might be helpful to validate this with Python's built-in HTML parser and test CSS selectors.",
          "reasoningTimingSource": "provider",
          "reasoningStartedAt": 1796842720558,
          "reasoningDurationMs": 1367,
          "generatedTitle": "Reviewing CSS Changes"
        },
        {
          "kind": "toolInvocationSerialized",
          "invocationMessage": "Search Tools",
          "isConfirmed": {
            "type": 1
          },
          "isComplete": true,
          "source": {
            "type": "internal",
            "label": "Built-In"
          },
          "toolCallId": "call_bfa16c4aa2a94e1196e68dcbbc8c2e32",
          "toolId": "tool_search",
          "startedAt": 1796842721970,
          "completedAt": 1796842724969
        },
        {
          "kind": "toolInvocationSerialized",
          "invocationMessage": "Search Tools",
          "isConfirmed": {
            "type": 1
          },
          "isComplete": true,
          "source": {
            "type": "internal",
            "label": "Built-In"
          },
          "toolCallId": "call_d62f00dc28bd44e6904e71e6052c577d",
          "toolId": "tool_search",
          "startedAt": 1796842726633,
          "completedAt": 1796842727233
        },
        {
          "kind": "toolInvocationSerialized",
          "invocationMessage": "Opening browser page at file:///C:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/index.html",
          "pastTenseMessage": {
            "value": "Opened [Browser](vscode-browser:/7546704c-80b0-4ab7-a116-c76ded9b101a?vscodeLinkType=browser)",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "isConfirmed": {
            "type": 4
          },
          "isComplete": true,
          "source": {
            "type": "internal",
            "label": "Built-In"
          },
          "icon": {
            "id": "open-in-product"
          },
          "toolCallId": "call_31024b14e5754f39b37c57031cb63324",
          "toolId": "open_browser_page",
          "startedAt": 1796842728793,
          "completedAt": 1796842733914
        },
        {
          "kind": "thinking",
          "id": "8fa79560-1cc3-4fb2-a9a7-1fd9d3dcea71",
          "value": "**Considering viewport dimensions**\n\nI’m exploring a browser snapshot for a desktop. The \"Open menu\" likely indicates a mobile viewport, so I might want to consider using Playwright for setting the viewport and evaluating it. I need to check image loading along with the dimensions for different media widths. I can set viewport sizes and evaluate computed styles but have to keep access limited to using `page.evaluate`. I also need to ensure there’s no overflow and call the tool to check everything.",
          "reasoningTimingSource": "provider",
          "reasoningStartedAt": 1796842736539,
          "reasoningDurationMs": 1432,
          "generatedTitle": "Considering viewport dimensions"
        },
        {
          "kind": "toolInvocationSerialized",
          "invocationMessage": {
            "value": "Running Playwright code...",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "pastTenseMessage": {
            "value": "Ran Playwright code",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "isConfirmed": {
            "type": 4
          },
          "isComplete": true,
          "source": {
            "type": "internal",
            "label": "Built-In"
          },
          "icon": {
            "id": "terminal"
          },
          "resultDetails": {
            "input": "await page.setViewportSize({ width: 1280, height: 900 }); const desktop = await page.evaluate(() => { const img = document.querySelector('.hero-photo'); const rect = img.getBoundingClientRect(); return { loaded: img.complete && img.naturalWidth > 0, naturalWidth: img.naturalWidth, naturalHeight: img.naturalHeight, imageWidth: Math.round(rect.width), imageHeight: Math.round(rect.height), objectFit: getComputedStyle(img).objectFit, radius: getComputedStyle(img).borderRadius, overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth }; }); await page.setViewportSize({ width: 390, height: 844 }); const mobile = await page.evaluate(() => { const img = document.querySelector('.hero-photo'); const rect = img.getBoundingClientRect(); return { imageWidth: Math.round(rect.width), imageHeight: Math.round(rect.height), overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth, columns: getComputedStyle(document.querySelector('.hero')).gridTemplateColumns }; }); return { desktop, mobile };",
            "inputLanguage": "javascript",
            "output": [
              {
                "type": "embed",
                "isText": true,
                "value": "{\n  \"desktop\": {\n    \"loaded\": true,\n    \"naturalWidth\": 1200,\n    \"naturalHeight\": 1600,\n    \"imageWidth\": 390,\n    \"imageHeight\": 1024,\n    \"objectFit\": \"cover\",\n    \"radius\": \"24px\",\n    \"overflow\": false\n  },\n  \"mobile\": {\n    \"imageWidth\": 320,\n    \"imageHeight\": 1024,\n    \"overflow\": false,\n    \"columns\": \"338.667px\"\n  }\n}"
              }
            ],
            "isError": false
          },
          "toolCallId": "call_bafe1c98c2484c77aea6403d8c94f89a",
          "toolId": "run_playwright_code",
          "startedAt": 1796842738021,
          "completedAt": 1796842745326
        },
        {
          "kind": "thinking",
          "id": "449c3b93-202c-4843-b718-54a85331df63",
          "value": "**Checking aspect ratio controls**\n\nI’m reviewing the explicit aspect ratio controls, particularly looking at height. It seems like adding `height:auto;` is a good move. I’m considering the browser's natural dimensions, which are 1200x1600, and it looks like the attachment file resolution is actually okay. That’s reassuring! I just want to ensure everything aligns properly without any unexpected issues.",
          "reasoningTimingSource": "provider",
          "reasoningStartedAt": 1796842750569,
          "reasoningDurationMs": 879,
          "generatedTitle": "Checking aspect ratio controls"
        },
        {
          "value": "Browser testing caught a sizing issue: the image’s intrinsic height was overriding the intended aspect ratio. I’m correcting the responsive image height and will recheck both viewport sizes.",
          "isTrusted": false,
          "supportThemeIcons": false,
          "supportHtml": false
        },
        {
          "kind": "toolInvocationSerialized",
          "presentation": "hidden",
          "invocationMessage": {
            "value": "Edit [](file:///c%3A/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/css/style.css)",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "pastTenseMessage": {
            "value": "Edit [](file:///c%3A/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/css/style.css)",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "isConfirmed": {
            "type": 1
          },
          "isComplete": true,
          "source": {
            "type": "internal",
            "label": "Built-In"
          },
          "toolCallId": "custom_call_c3235db83f1f4db585c526c57401a580",
          "toolId": "apply_patch",
          "summary": {
            "kind": "edit",
            "resources": [
              {
                "uri": {
                  "$mid": 1,
                  "external": "file:///c%3A/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/css/style.css",
                  "path": "/c:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/css/style.css",
                  "scheme": "file"
                }
              }
            ]
          },
          "startedAt": 1796842751747,
          "completedAt": 1796842752584
        },
        {
          "kind": "externalEdit",
          "uri": {
            "$mid": 1,
            "fsPath": "c:\\Users\\duygu\\OneDrive\\Dokumente\\duyghuasgarzade.github.io\\css\\style.css",
            "_sep": 1,
            "external": "file:///c%3A/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/css/style.css",
            "path": "/c:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/css/style.css",
            "scheme": "file"
          },
          "editKind": "edit",
          "beforeContentUri": {
            "$mid": 1,
            "external": "vscode-agent-host://local/c%3A/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/css/style.css?_ah%3DeyJzY2hlbWUiOiJzZXNzaW9uLWRiIiwicXVlcnkiOiJ7XCJzZXNzaW9uVXJpXCI6XCJhaHAtc2Vzc2lvbjovNTMyN2E2YmItOGE1ZC00NjE0LTgyZWItNGJmYWIyYjE1MzdmXCIsXCJ0b29sQ2FsbElkXCI6XCJjdXN0b21fY2FsbF9jMzIzNWRiODNmMWY0ZGI1ODVjNTI2YzU3NDAxYTU4MFwiLFwiZmlsZVBhdGhcIjpcImM6XFxcXFVzZXJzXFxcXGR1eWd1XFxcXE9uZURyaXZlXFxcXERva3VtZW50ZVxcXFxkdXlnaHVhc2dhcnphZGUuZ2l0aHViLmlvXFxcXGNzc1xcXFxzdHlsZS5jc3NcIixcInBhcnRcIjpcImJlZm9yZVwifSIsImNvbnRlbnRSZWYiOnRydWUsImZpbGVVcmkiOiJmaWxlOi8vL2MlM0EvVXNlcnMvZHV5Z3UvT25lRHJpdmUvRG9rdW1lbnRlL2R1eWdodWFzZ2FyemFkZS5naXRodWIuaW8vY3NzL3N0eWxlLmNzcyJ9",
            "path": "/c:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/css/style.css",
            "scheme": "vscode-agent-host",
            "authority": "local",
            "query": "_ah=eyJzY2hlbWUiOiJzZXNzaW9uLWRiIiwicXVlcnkiOiJ7XCJzZXNzaW9uVXJpXCI6XCJhaHAtc2Vzc2lvbjovNTMyN2E2YmItOGE1ZC00NjE0LTgyZWItNGJmYWIyYjE1MzdmXCIsXCJ0b29sQ2FsbElkXCI6XCJjdXN0b21fY2FsbF9jMzIzNWRiODNmMWY0ZGI1ODVjNTI2YzU3NDAxYTU4MFwiLFwiZmlsZVBhdGhcIjpcImM6XFxcXFVzZXJzXFxcXGR1eWd1XFxcXE9uZURyaXZlXFxcXERva3VtZW50ZVxcXFxkdXlnaHVhc2dhcnphZGUuZ2l0aHViLmlvXFxcXGNzc1xcXFxzdHlsZS5jc3NcIixcInBhcnRcIjpcImJlZm9yZVwifSIsImNvbnRlbnRSZWYiOnRydWUsImZpbGVVcmkiOiJmaWxlOi8vL2MlM0EvVXNlcnMvZHV5Z3UvT25lRHJpdmUvRG9rdW1lbnRlL2R1eWdodWFzZ2FyemFkZS5naXRodWIuaW8vY3NzL3N0eWxlLmNzcyJ9"
          },
          "afterContentUri": {
            "$mid": 1,
            "external": "vscode-agent-host://local/c%3A/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/css/style.css?_ah%3DeyJzY2hlbWUiOiJzZXNzaW9uLWRiIiwicXVlcnkiOiJ7XCJzZXNzaW9uVXJpXCI6XCJhaHAtc2Vzc2lvbjovNTMyN2E2YmItOGE1ZC00NjE0LTgyZWItNGJmYWIyYjE1MzdmXCIsXCJ0b29sQ2FsbElkXCI6XCJjdXN0b21fY2FsbF9jMzIzNWRiODNmMWY0ZGI1ODVjNTI2YzU3NDAxYTU4MFwiLFwiZmlsZVBhdGhcIjpcImM6XFxcXFVzZXJzXFxcXGR1eWd1XFxcXE9uZURyaXZlXFxcXERva3VtZW50ZVxcXFxkdXlnaHVhc2dhcnphZGUuZ2l0aHViLmlvXFxcXGNzc1xcXFxzdHlsZS5jc3NcIixcInBhcnRcIjpcImFmdGVyXCJ9IiwiY29udGVudFJlZiI6dHJ1ZSwiZmlsZVVyaSI6ImZpbGU6Ly8vYyUzQS9Vc2Vycy9kdXlndS9PbmVEcml2ZS9Eb2t1bWVudGUvZHV5Z2h1YXNnYXJ6YWRlLmdpdGh1Yi5pby9jc3Mvc3R5bGUuY3NzIn0",
            "path": "/c:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/css/style.css",
            "scheme": "vscode-agent-host",
            "authority": "local",
            "query": "_ah=eyJzY2hlbWUiOiJzZXNzaW9uLWRiIiwicXVlcnkiOiJ7XCJzZXNzaW9uVXJpXCI6XCJhaHAtc2Vzc2lvbjovNTMyN2E2YmItOGE1ZC00NjE0LTgyZWItNGJmYWIyYjE1MzdmXCIsXCJ0b29sQ2FsbElkXCI6XCJjdXN0b21fY2FsbF9jMzIzNWRiODNmMWY0ZGI1ODVjNTI2YzU3NDAxYTU4MFwiLFwiZmlsZVBhdGhcIjpcImM6XFxcXFVzZXJzXFxcXGR1eWd1XFxcXE9uZURyaXZlXFxcXERva3VtZW50ZVxcXFxkdXlnaHVhc2dhcnphZGUuZ2l0aHViLmlvXFxcXGNzc1xcXFxzdHlsZS5jc3NcIixcInBhcnRcIjpcImFmdGVyXCJ9IiwiY29udGVudFJlZiI6dHJ1ZSwiZmlsZVVyaSI6ImZpbGU6Ly8vYyUzQS9Vc2Vycy9kdXlndS9PbmVEcml2ZS9Eb2t1bWVudGUvZHV5Z2h1YXNnYXJ6YWRlLmdpdGh1Yi5pby9jc3Mvc3R5bGUuY3NzIn0"
          },
          "diff": {
            "added": 1,
            "removed": 0
          },
          "undoStopId": "custom_call_c3235db83f1f4db585c526c57401a580"
        },
        {
          "kind": "thinking",
          "id": "2d0e0e8e-beb8-408b-99ce-7301cce5bc07",
          "value": "**Reloading and testing tools**\n\nI need to reload the browser and run some tests. It looks like I should call the navigate reload and see if Playwright can use multi-tool features. I think I need to do the reload sequentially before I evaluate everything. So first, I’ll use navigate, and then I can analyze with Playwright. I’m just making sure my approach is clear. Let’s see how it goes!",
          "reasoningTimingSource": "provider",
          "reasoningStartedAt": 1796842753607,
          "reasoningDurationMs": 1064,
          "generatedTitle": "Reloading and testing tools"
        },
        {
          "kind": "toolInvocationSerialized",
          "invocationMessage": {
            "value": "Reloading [Browser](vscode-browser:/7546704c-80b0-4ab7-a116-c76ded9b101a?vscodeLinkType=browser)",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "pastTenseMessage": {
            "value": "Reloaded [Browser](vscode-browser:/7546704c-80b0-4ab7-a116-c76ded9b101a?vscodeLinkType=browser)",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "isConfirmed": {
            "type": 1
          },
          "isComplete": true,
          "source": {
            "type": "internal",
            "label": "Built-In"
          },
          "icon": {
            "id": "refresh"
          },
          "toolCallId": "call_992cce5465e34189bdbbcf112555d8e2",
          "toolId": "navigate_page",
          "startedAt": 1796842754781,
          "completedAt": 1796842755592
        },
        {
          "kind": "toolInvocationSerialized",
          "invocationMessage": {
            "value": "Running Playwright code...",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "pastTenseMessage": {
            "value": "Ran Playwright code",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "isConfirmed": {
            "type": 3,
            "scope": "session"
          },
          "isComplete": true,
          "source": {
            "type": "internal",
            "label": "Built-In"
          },
          "icon": {
            "id": "terminal"
          },
          "resultDetails": {
            "input": "await page.setViewportSize({ width: 1280, height: 900 }); const desktop = await page.evaluate(() => { const img = document.querySelector('.hero-photo'); const rect = img.getBoundingClientRect(); return { loaded: img.complete && img.naturalWidth > 0, naturalWidth: img.naturalWidth, naturalHeight: img.naturalHeight, imageWidth: Math.round(rect.width), imageHeight: Math.round(rect.height), objectFit: getComputedStyle(img).objectFit, radius: getComputedStyle(img).borderRadius, overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth }; }); await page.setViewportSize({ width: 390, height: 844 }); const mobile = await page.evaluate(() => { const img = document.querySelector('.hero-photo'); const rect = img.getBoundingClientRect(); return { imageWidth: Math.round(rect.width), imageHeight: Math.round(rect.height), overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth, columns: getComputedStyle(document.querySelector('.hero')).gridTemplateColumns }; }); return { desktop, mobile };",
            "inputLanguage": "javascript",
            "output": [
              {
                "type": "embed",
                "isText": true,
                "value": "{\n  \"desktop\": {\n    \"loaded\": true,\n    \"naturalWidth\": 1200,\n    \"naturalHeight\": 1600,\n    \"imageWidth\": 390,\n    \"imageHeight\": 488,\n    \"objectFit\": \"cover\",\n    \"radius\": \"24px\",\n    \"overflow\": false\n  },\n  \"mobile\": {\n    \"imageWidth\": 320,\n    \"imageHeight\": 400,\n    \"overflow\": false,\n    \"columns\": \"354px\"\n  }\n}"
              }
            ],
            "isError": false
          },
          "toolCallId": "call_984a27287c22462480b1fd169ecfc3cf",
          "toolId": "run_playwright_code",
          "startedAt": 1796842757902,
          "completedAt": 1796842758287
        },
        {
          "kind": "toolInvocationSerialized",
          "invocationMessage": "Verify photo asset matches original",
          "isConfirmed": {
            "type": 4,
            "selectedButton": "allow-once",
            "selectedButtonKind": "approve"
          },
          "isComplete": true,
          "source": {
            "type": "internal",
            "label": "Built-In"
          },
          "toolSpecificData": {
            "kind": "terminal",
            "commandLine": {
              "original": "$source = (Get-FileHash -Algorithm SHA256 'C:\\Users\\duygu\\Downloads\\WhatsApp Image 2026-12-09 at 22.51.18.jpeg').Hash; $copy = (Get-FileHash -Algorithm SHA256 'images\\profile-photo.jpeg').Hash; if ($source -ne $copy) { throw 'Copied photo does not match the supplied source.' }; Write-Output 'Profile photo copy matches the supplied source.'"
            },
            "editable": false,
            "intention": "Verify photo asset matches original",
            "language": "shellscript",
            "terminalToolSessionId": "{\"terminal\":\"agenthost-terminal://shell/5327a6bb-8a5d-4614-82eb-4bfab2b1537f/call_c0fcd033e2284d0a9137274284ad5d00?%7B%22storage%22%3A%22ahp-session%3A%2F5327a6bb-8a5d-4614-82eb-4bfab2b1537f%22%2C%22session%22%3A%22ahp-session%3A%2F5327a6bb-8a5d-4614-82eb-4bfab2b1537f%22%2C%22chat%22%3A%22ahp-chat%3A%2F0d96e351-afad-4de1-9785-c2622fc9dea3%22%2C%22toolCallId%22%3A%22call_c0fcd033e2284d0a9137274284ad5d00%22%7D\",\"session\":\"ahp-session:/5327a6bb-8a5d-4614-82eb-4bfab2b1537f\"}",
            "terminalCommandUri": {
              "$mid": 1,
              "path": "/5327a6bb-8a5d-4614-82eb-4bfab2b1537f/call_c0fcd033e2284d0a9137274284ad5d00",
              "scheme": "agenthost-terminal",
              "authority": "shell",
              "query": "{\"storage\":\"ahp-session:/5327a6bb-8a5d-4614-82eb-4bfab2b1537f\",\"session\":\"ahp-session:/5327a6bb-8a5d-4614-82eb-4bfab2b1537f\",\"chat\":\"ahp-chat:/0d96e351-afad-4de1-9785-c2622fc9dea3\",\"toolCallId\":\"call_c0fcd033e2284d0a9137274284ad5d00\"}"
            },
            "isPty": false,
            "terminalCommandOutput": {
              "text": "Profile photo copy matches the supplied source.\r\n"
            },
            "terminalCommandState": {
              "exitCode": 0
            }
          },
          "toolCallId": "call_c0fcd033e2284d0a9137274284ad5d00",
          "toolId": "powershell",
          "summary": {
            "kind": "command"
          },
          "startedAt": 1796842761332,
          "completedAt": 1796842767323
        },
        {
          "kind": "toolInvocationSerialized",
          "invocationMessage": {
            "value": "Running `git --no-pager diff --check; git --no-pager status --short; Get-Item images\\p...`",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "isConfirmed": {
            "type": 1
          },
          "isComplete": true,
          "source": {
            "type": "internal",
            "label": "Built-In"
          },
          "toolSpecificData": {
            "kind": "terminal",
            "commandLine": {
              "original": "git --no-pager diff --check; git --no-pager status --short; Get-Item images\\profile-photo.jpeg | Select-Object Name,Length"
            },
            "editable": false,
            "intention": "Final whitespace and worktree check",
            "language": "shellscript",
            "terminalToolSessionId": "{\"terminal\":\"agenthost-terminal://shell/5327a6bb-8a5d-4614-82eb-4bfab2b1537f/call_852ec6bd008043ca881bf380607d8f25?%7B%22storage%22%3A%22ahp-session%3A%2F5327a6bb-8a5d-4614-82eb-4bfab2b1537f%22%2C%22session%22%3A%22ahp-session%3A%2F5327a6bb-8a5d-4614-82eb-4bfab2b1537f%22%2C%22chat%22%3A%22ahp-chat%3A%2F0d96e351-afad-4de1-9785-c2622fc9dea3%22%2C%22toolCallId%22%3A%22call_852ec6bd008043ca881bf380607d8f25%22%7D\",\"session\":\"ahp-session:/5327a6bb-8a5d-4614-82eb-4bfab2b1537f\"}",
            "terminalCommandUri": {
              "$mid": 1,
              "path": "/5327a6bb-8a5d-4614-82eb-4bfab2b1537f/call_852ec6bd008043ca881bf380607d8f25",
              "scheme": "agenthost-terminal",
              "authority": "shell",
              "query": "{\"storage\":\"ahp-session:/5327a6bb-8a5d-4614-82eb-4bfab2b1537f\",\"session\":\"ahp-session:/5327a6bb-8a5d-4614-82eb-4bfab2b1537f\",\"chat\":\"ahp-chat:/0d96e351-afad-4de1-9785-c2622fc9dea3\",\"toolCallId\":\"call_852ec6bd008043ca881bf380607d8f25\"}"
            },
            "isPty": false,
            "terminalCommandOutput": {
              "text": " M css/style.css\r\n M index.html\r\n?? chat2.md\r\n?? images/\r\n\r\nName               Length\r\n----               ------\r\nprofile-photo.jpeg 584804\r\n\r\n\r\n"
            },
            "terminalCommandState": {
              "exitCode": 0
            }
          },
          "toolCallId": "call_852ec6bd008043ca881bf380607d8f25",
          "toolId": "powershell",
          "summary": {
            "kind": "command"
          },
          "startedAt": 1796842761399,
          "completedAt": 1796842765647
        },
        {
          "kind": "thinking",
          "id": "6fb59faa-3620-4936-9574-3f128826a89d",
          "value": "**Finalizing project assets**\n\nI need to make sure that everything is finalized with the project, including links to the index CSS and image, formatted correctly. I’m noting that the unrelated chat2.md remains untouched—it could be important. I've tested responsiveness at different widths—1280 and 390. I should keep the navigation footer and consider if artifact registration for the generated local file is necessary. I'll make sure file links are properly included, especially for the profile photo. Everything seems good!",
          "reasoningTimingSource": "provider",
          "reasoningStartedAt": 1796842768905,
          "reasoningDurationMs": 864,
          "generatedTitle": "Finalizing project assets"
        },
        {
          "value": "Updated the hero with your photo, **Duyghu Asgarzade**, and “Computer Engineering student at ADA University.” Removed the DA placeholder, old intro, and generic hero content; navigation and footer remain.\n\nThe photo is in [images/profile-photo.jpeg](/C:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/images/profile-photo.jpeg), cropped without stretching and styled responsively in [style.css](/C:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/css/style.css). Verified the image loads and fits at desktop and mobile widths, with no horizontal overflow. [index.html](/C:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/index.html) and `style.css` pass `git diff --check`.\n\nI left the unrelated untracked `chat2.md` untouched.",
          "isTrusted": false,
          "supportThemeIcons": false,
          "supportHtml": false
        }
      ],
      "agent": {
        "id": "agent-host-copilotcli",
        "name": "agent-host-copilotcli",
        "fullName": "Copilot",
        "description": "Copilot SDK agent running in the local agent host process",
        "extensionId": {
          "value": "vscode.agent-host",
          "_lower": "vscode.agent-host"
        },
        "extensionPublisherId": "vscode",
        "extensionDisplayName": "Agent Host",
        "isDefault": false,
        "isDynamic": true,
        "isCore": true,
        "metadata": {
          "themeIcon": {
            "id": "copilot"
          }
        },
        "slashCommands": [],
        "locations": [
          "panel"
        ],
        "modes": [
          "agent",
          "ask"
        ],
        "disambiguation": []
      },
      "timestamp": 1796842660503,
      "modelId": "agent-host-copilotcli:auto",
      "modelConfiguration": {
        "tier": "balance",
        "vscode.modelConfiguration.tier.source": "default"
      },
      "modeInfo": {
        "kind": "agent",
        "isBuiltin": true,
        "telemetryModeId": "agent",
        "telemetryModeName": "agent",
        "permissionLevel": "default"
      },
      "responseId": "response_debb9796-b8be-4511-aa14-506f856a20d9",
      "result": {
        "timings": {
          "firstProgress": 10775,
          "totalElapsed": 110646
        },
        "details": "Copilot Fusion (gpt-6-luna) • 1.4 credits",
        "metadata": {
          "resolvedModel": "gpt-6-luna"
        }
      },
      "responseMarkdownInfo": [],
      "followups": [],
      "modelState": {
        "value": 1,
        "completedAt": 1796842771413
      },
      "contentReferences": [],
      "codeCitations": [],
      "responseTimestamp": 1796842660503,
      "timeSpentWaiting": 21339,
      "promptTokens": 45256,
      "completionTokens": 7195,
      "lastCallCompletionTokens": 306,
      "latestModelCall": {
        "duration": 2458,
        "outputTokens": 306
      },
      "copilotCredits": 1.4395115,
      "modelTotals": [
        {
          "model": "gpt-6-luna",
          "inputTokens": 558974,
          "cachedTokens": 513679,
          "outputTokens": 7195
        }
      ],
      "sessionCopilotCredits": 2.318764,
      "sessionCopilotCreditsStatus": "complete",
      "elapsedMs": 89571
    },
    {
      "requestId": "request_7a92cfdd-04a5-41b3-926c-35f91d08c0e0",
      "message": {
        "parts": [
          {
            "range": {
              "start": 0,
              "endExclusive": 1698
            },
            "editorRange": {
              "startLineNumber": 1,
              "startColumn": 1,
              "endLineNumber": 20,
              "endColumn": 63
            },
            "text": "Redesign the home page (index.html) with these changes. Use only HTML, CSS and JavaScript, no libraries. Keep CSS in css/ and JS in js/.\r\n\r\n1. Hero section (top of the page):\r\n- On the right side, show my profile photo (images/profile-photo.jpeg) inside a circle, about 280px wide. Use object-fit: cover and a suitable object-position so my face is centered and the image is not stretched.\r\n- On the left side, show my name \"Duyghu Asgarzade\" in large text, and below it \"Computer Engineering student at ADA University\".\r\n- On mobile, stack the photo and the text vertically.\r\n\r\n2. Second section (appears when the user scrolls down):\r\n- Show \"Welcome to my personal portfolio\" in large letters.\r\n- When this section scrolls into view (use IntersectionObserver), the title appears suddenly with a firework-style burst animation: the text pops from the center with a scale effect, and small colored particles shoot outward from it and fade away. Trigger it once.\r\n\r\n3. Below the title, add a text reveal animation for this sentence: \"I am a Computer Engineering student passionate about technology, new ideas and problem-solving\". The words should appear one by one (fade and slide up) when scrolled into view.\r\n\r\n4. Below that, show two large clickable cards or buttons: \"About\" (links to about.html) and \"Projects\" (links to projects.html).\r\n\r\n5. Keep the top navigation bar with Home, About and Projects links, and keep the footer with the GitHub icon. Do not remove them.\r\n\r\n6. Create simple placeholder pages about.html and projects.html with the same navigation and footer, so the links do not break. I will fill them in later.\r\n\r\nMake everything responsive and respect prefers-reduced-motion.",
            "kind": "text"
          }
        ],
        "text": "Redesign the home page (index.html) with these changes. Use only HTML, CSS and JavaScript, no libraries. Keep CSS in css/ and JS in js/.\r\n\r\n1. Hero section (top of the page):\r\n- On the right side, show my profile photo (images/profile-photo.jpeg) inside a circle, about 280px wide. Use object-fit: cover and a suitable object-position so my face is centered and the image is not stretched.\r\n- On the left side, show my name \"Duyghu Asgarzade\" in large text, and below it \"Computer Engineering student at ADA University\".\r\n- On mobile, stack the photo and the text vertically.\r\n\r\n2. Second section (appears when the user scrolls down):\r\n- Show \"Welcome to my personal portfolio\" in large letters.\r\n- When this section scrolls into view (use IntersectionObserver), the title appears suddenly with a firework-style burst animation: the text pops from the center with a scale effect, and small colored particles shoot outward from it and fade away. Trigger it once.\r\n\r\n3. Below the title, add a text reveal animation for this sentence: \"I am a Computer Engineering student passionate about technology, new ideas and problem-solving\". The words should appear one by one (fade and slide up) when scrolled into view.\r\n\r\n4. Below that, show two large clickable cards or buttons: \"About\" (links to about.html) and \"Projects\" (links to projects.html).\r\n\r\n5. Keep the top navigation bar with Home, About and Projects links, and keep the footer with the GitHub icon. Do not remove them.\r\n\r\n6. Create simple placeholder pages about.html and projects.html with the same navigation and footer, so the links do not break. I will fill them in later.\r\n\r\nMake everything responsive and respect prefers-reduced-motion."
      },
      "variableData": {
        "variables": [
          {
            "value": "The following browser pages are currently shared with you and can be interacted with using the browser tools:\n- [7546704c-80b0-4ab7-a116-c76ded9b101a] Duyghu Asgarzade | Portfolio (file:///C:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/index.html) (active)",
            "name": "Browser Pages",
            "id": "Browser Pages",
            "kind": "workspace"
          }
        ]
      },
      "response": [
        {
          "kind": "thinking",
          "id": "eba16870-31e0-4f35-86d9-e0fd2b53844b",
          "value": "**Inspecting code and images**\n\nI have a sizable task, but it feels manageable. I need to inspect the current index, CSS, JS, and check the git status, especially regarding any untracked files from chat2.md. I want to avoid potential overwriting issues. Additionally, I need to add the projects pages and animations using vanilla. When positioning a photo, I might center the individual's face around certain coordinates in the image. I'll need to determine appropriate cropping to showcase the face correctly.\n\n**Framing the face in images**\n\nWhen framing the face, I might use `object-position: center 42%` and consider cropping with `object-position: center 38%` to properly align the face. The crop window offset is important, especially for oversized images rendered at a specific width and aspect ratio. If the position is set to 50% centered, the top crop would require a 46.5 px adjustment. Given that the face is at 47% vertically, the desired circle crop should have the facial region around 44%. I’ll aim to crop 15-20% of the original image's top.",
          "reasoningTimingSource": "provider",
          "reasoningStartedAt": 1796844189036,
          "reasoningDurationMs": 3544
        },
        {
          "value": "I’ll inspect the current home page, styles, and menu script, then adapt them into a responsive home page and matching placeholder pages.",
          "isTrusted": false,
          "supportThemeIcons": false,
          "supportHtml": false
        },
        {
          "kind": "toolInvocationSerialized",
          "invocationMessage": {
            "value": "Read [](file:///c%3A/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/index.html)",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "pastTenseMessage": {
            "value": "Read [](file:///c%3A/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/index.html)",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "isConfirmed": {
            "type": 1
          },
          "isComplete": true,
          "source": {
            "type": "internal",
            "label": "Built-In"
          },
          "resultDetails": {
            "input": "{\n  \"path\": \"C:\\\\Users\\\\duygu\\\\OneDrive\\\\Dokumente\\\\duyghuasgarzade.github.io\\\\index.html\"\n}",
            "inputLanguage": "json",
            "output": [
              {
                "type": "embed",
                "value": "\ndiff --git a/C:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/index.html b/C:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/index.html\nindex 0000000..0000000 100644\n--- a/C:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/index.html\n+++ b/C:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/index.html\n@@ -1,60 +1,60 @@\n <!DOCTYPE html>\n <html lang=\"en\">\n <head>\n   <meta charset=\"UTF-8\">\n   <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n   <meta name=\"description\" content=\"Duyghu Asgarzade's SITE 1101 personal portfolio.\">\n   <title>Duyghu Asgarzade | Portfolio</title>\n   <link rel=\"stylesheet\" href=\"css/style.css\">\n   <script src=\"js/main.js\" defer></script>\n </head>\n <body>\n   <a class=\"skip-link\" href=\"#main\">Skip to main content</a>\n \n   <header class=\"site-header\">\n     <nav class=\"navigation container\" aria-label=\"Main navigation\">\n       <a class=\"brand\" href=\"index.html\" aria-label=\"Duyghu Asgarzade — home\">DA<span>.</span></a>\n       <button class=\"menu-toggle\" type=\"button\" aria-expanded=\"false\" aria-controls=\"primary-menu\">\n         <span class=\"menu-toggle-label\">Open menu</span>\n         <span class=\"menu-toggle-icon\" aria-hidden=\"true\"></span>\n       </button>\n       <ul class=\"nav-links\" id=\"primary-menu\">\n         <li><a href=\"index.html\" aria-current=\"page\">Home</a></li>\n         <li><a href=\"about.html\">About</a></li>\n         <li><a href=\"projects.html\">Projects</a></li>\n       </ul>\n     </nav>\n   </header>\n \n   <main id=\"main\">\n     <section class=\"hero container\" aria-labelledby=\"hero-title\">\n       <div class=\"hero-content\">\n         <h1 id=\"hero-title\">Duyghu Asgarzade</h1>\n         <p class=\"hero-description\">Computer Engineering student at ADA University</p>\n       </div>\n       <img\n         class=\"hero-photo\"\n         src=\"images/profile-photo.jpeg\"\n         alt=\"Duyghu Asgarzade\"\n         width=\"768\"\n         height=\"1024\"\n       >\n     </section>\n   </main>\n \n   <footer class=\"site-footer\">\n     <div class=\"footer-content container\">\n       <p>© <span id=\"current-year\">2026</span> Duyghu Asgarzade <span class=\"footer-separator\">·</span> SITE 1101</p>\n       <a class=\"github-link\" href=\"https://github.com/duyghuasgarzade.github.io\" target=\"_blank\" rel=\"noopener noreferrer\">\n         <svg class=\"github-icon\" viewBox=\"0 0 24 24\" role=\"img\" aria-labelledby=\"github-title\">\n           <title id=\"github-title\">GitHub</title>\n           <path fill=\"currentColor\" d=\"M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.08c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.24-1.62-1.24-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 1.7 2.62 1.21 3.26.92.1-.72.39-1.21.71-1.49-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.11-1.45 3.04-1.15 3.04-1.15.61 1.54.23 2.68.12 2.96.71.78 1.14 1.78 1.14 3.01 0 4.29-2.61 5.23-5.1 5.5.4.35.76 1.03.76 2.08v3.05c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z\"/>\n         </svg>\n         <span>GitHub</span>\n         <span class=\"external-arrow\" aria-hidden=\"true\">↗</span>\n       </a>\n     </div>\n   </footer>\n </body>\n </html>\n \n",
                "isText": true,
                "mimeType": "text/plain"
              }
            ],
            "isError": false
          },
          "toolCallId": "call_80b0432d5d4847d09cecbdbd5bcd0300",
          "toolId": "view",
          "summary": {
            "kind": "read",
            "resources": [
              {
                "uri": {
                  "$mid": 1,
                  "path": "/C:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/index.html",
                  "scheme": "file"
                }
              }
            ]
          },
          "startedAt": 1796844193689,
          "completedAt": 1796844194242
        },
        {
          "kind": "toolInvocationSerialized",
          "invocationMessage": {
            "value": "Read [](file:///c%3A/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/css/style.css)",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "pastTenseMessage": {
            "value": "Read [](file:///c%3A/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/css/style.css)",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "isConfirmed": {
            "type": 1
          },
          "isComplete": true,
          "source": {
            "type": "internal",
            "label": "Built-In"
          },
          "resultDetails": {
            "input": "{\n  \"path\": \"C:\\\\Users\\\\duygu\\\\OneDrive\\\\Dokumente\\\\duyghuasgarzade.github.io\\\\css\\\\style.css\"\n}",
            "inputLanguage": "json",
            "output": [
              {
                "type": "embed",
                "value": "\ndiff --git a/C:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/css/style.css b/C:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/css/style.css\nindex 0000000..0000000 100644\n--- a/C:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/css/style.css\n+++ b/C:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/css/style.css\n@@ -1,317 +1,317 @@\n @import url(\"https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap\");\n \n :root {\n   color-scheme: light;\n   --ink: #17241f;\n   --muted: #64716b;\n   --accent: #c9f36a;\n   --accent-dark: #9ac53e;\n   --paper: #f7f8f3;\n   --line: #e4e9df;\n   font-family: \"DM Sans\", sans-serif;\n   font-synthesis: none;\n   text-rendering: optimizeLegibility;\n }\n \n * {\n   box-sizing: border-box;\n }\n \n html {\n   scroll-behavior: smooth;\n }\n \n body {\n   min-width: 320px;\n   min-height: 100vh;\n   margin: 0;\n   display: flex;\n   flex-direction: column;\n   color: var(--ink);\n   background: var(--paper);\n }\n \n a {\n   color: inherit;\n   text-decoration: none;\n }\n \n .container {\n   width: min(1120px, calc(100% - 48px));\n   margin-inline: auto;\n }\n \n .skip-link {\n   position: absolute;\n   z-index: 5;\n   top: 12px;\n   left: 12px;\n   padding: 10px 14px;\n   transform: translateY(-160%);\n   border-radius: 6px;\n   color: var(--ink);\n   background: var(--accent);\n }\n \n .skip-link:focus {\n   transform: translateY(0);\n }\n \n .site-header {\n   border-bottom: 1px solid var(--line);\n }\n \n .navigation {\n   min-height: 82px;\n   display: flex;\n   align-items: center;\n   justify-content: space-between;\n }\n \n .brand {\n   font-family: \"Manrope\", sans-serif;\n   font-size: 1.55rem;\n   font-weight: 800;\n   letter-spacing: -0.08em;\n }\n \n .brand span {\n   color: var(--accent-dark);\n }\n \n .nav-links {\n   display: flex;\n   align-items: center;\n   gap: 38px;\n   margin: 0;\n   padding: 0;\n   list-style: none;\n }\n \n .nav-links a {\n   color: var(--muted);\n   font-size: 0.9rem;\n   transition: color 160ms ease;\n }\n \n .nav-links a:hover,\n .nav-links a[aria-current=\"page\"] {\n   color: var(--ink);\n }\n \n .nav-links a[aria-current=\"page\"] {\n   font-weight: 700;\n }\n \n .menu-toggle {\n   display: none;\n }\n \n main {\n   flex: 1;\n }\n \n .hero {\n   min-height: 560px;\n   display: grid;\n   grid-template-columns: 1fr 0.85fr;\n   align-items: center;\n   gap: 72px;\n   padding-block: 70px;\n }\n \n .hero-content {\n   max-width: 600px;\n }\n \n h1 {\n   max-width: 610px;\n   margin: 0 0 18px;\n   font-family: \"Manrope\", sans-serif;\n   font-size: clamp(2.8rem, 6vw, 5rem);\n   font-weight: 700;\n   letter-spacing: -0.075em;\n   line-height: 1.08;\n }\n \n h1 span {\n   color: #769d2f;\n }\n \n .hero-description {\n   max-width: 500px;\n   margin: 0;\n   color: var(--muted);\n   font-size: clamp(1.05rem, 2vw, 1.3rem);\n   line-height: 1.7;\n }\n \n .hero-photo {\n   width: min(100%, 390px);\n   height: auto;\n   aspect-ratio: 4 / 5;\n   justify-self: end;\n   border-radius: 24px;\n   object-fit: cover;\n   object-position: center 48%;\n }\n \n .site-footer {\n   border-top: 1px solid var(--line);\n }\n \n .footer-content {\n   min-height: 78px;\n   display: flex;\n   align-items: center;\n   justify-content: space-between;\n   gap: 20px;\n }\n \n .footer-content p {\n   margin: 0;\n   color: var(--muted);\n   font-size: 0.8rem;\n }\n \n .footer-separator {\n   padding-inline: 5px;\n   color: var(--accent-dark);\n }\n \n .github-link {\n   display: inline-flex;\n   align-items: center;\n   gap: 9px;\n   font-size: 0.84rem;\n   font-weight: 700;\n }\n \n .github-icon {\n   width: 20px;\n   height: 20px;\n }\n \n .external-arrow {\n   color: var(--muted);\n }\n \n @media (max-width: 760px) {\n   .container {\n     width: min(100% - 36px, 560px);\n   }\n \n   .navigation {\n     min-height: 72px;\n   }\n \n   .menu-toggle {\n     width: 42px;\n     height: 42px;\n     display: grid;\n     place-items: center;\n     border: 1px solid var(--line);\n     border-radius: 4px;\n     color: var(--ink);\n     background: transparent;\n     cursor: pointer;\n   }\n \n   .menu-toggle-label {\n     position: absolute;\n     width: 1px;\n     height: 1px;\n     overflow: hidden;\n     clip: rect(0, 0, 0, 0);\n     white-space: nowrap;\n     clip-path: inset(50%);\n   }\n \n   .menu-toggle-icon,\n   .menu-toggle-icon::before,\n   .menu-toggle-icon::after {\n     width: 17px;\n     height: 2px;\n     display: block;\n     background: currentColor;\n   }\n \n   .menu-toggle-icon {\n     position: relative;\n   }\n \n   .menu-toggle-icon::before,\n   .menu-toggle-icon::after {\n     position: absolute;\n     left: 0;\n     content: \"\";\n   }\n \n   .menu-toggle-icon::before {\n     top: -6px;\n   }\n \n   .menu-toggle-icon::after {\n     top: 6px;\n   }\n \n   .nav-links {\n     position: absolute;\n     z-index: 3;\n     top: 71px;\n     right: 0;\n     left: 0;\n     display: none;\n     gap: 0;\n     padding: 8px 18px 16px;\n     border-bottom: 1px solid var(--line);\n     background: var(--paper);\n   }\n \n   .nav-links.is-open {\n     display: block;\n   }\n \n   .nav-links li a {\n     display: block;\n     padding: 12px 0;\n   }\n \n   .hero {\n     min-height: 0;\n     grid-template-columns: 1fr;\n     justify-items: center;\n     gap: 36px;\n     padding-block: 64px 56px;\n   }\n \n   .hero-content {\n     width: 100%;\n     text-align: center;\n   }\n \n   .hero-photo {\n     width: min(82vw, 360px);\n     justify-self: center;\n   }\n }\n \n @media (max-width: 420px) {\n   .footer-content {\n     min-height: 86px;\n     align-items: flex-start;\n     justify-content: center;\n     flex-direction: column;\n     gap: 10px;\n   }\n }\n \n @media (prefers-reduced-motion: reduce) {\n   *,\n   *::before,\n   *::after {\n     scroll-behavior: auto !important;\n     transition-duration: 0.01ms !important;\n   }\n }\n \n",
                "isText": true,
                "mimeType": "text/plain"
              }
            ],
            "isError": false
          },
          "toolCallId": "call_96d9b6b04f8a4ddaa0fe77d2fb760cf6",
          "toolId": "view",
          "summary": {
            "kind": "read",
            "resources": [
              {
                "uri": {
                  "$mid": 1,
                  "path": "/C:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/css/style.css",
                  "scheme": "file"
                }
              }
            ]
          },
          "startedAt": 1796844193772,
          "completedAt": 1796844194298
        },
        {
          "kind": "toolInvocationSerialized",
          "invocationMessage": {
            "value": "Read [](file:///c%3A/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/js/main.js)",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "pastTenseMessage": {
            "value": "Read [](file:///c%3A/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/js/main.js)",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "isConfirmed": {
            "type": 1
          },
          "isComplete": true,
          "source": {
            "type": "internal",
            "label": "Built-In"
          },
          "resultDetails": {
            "input": "{\n  \"path\": \"C:\\\\Users\\\\duygu\\\\OneDrive\\\\Dokumente\\\\duyghuasgarzade.github.io\\\\js\\\\main.js\"\n}",
            "inputLanguage": "json",
            "output": [
              {
                "type": "embed",
                "value": "\ndiff --git a/C:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/js/main.js b/C:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/js/main.js\nindex 0000000..0000000 100644\n--- a/C:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/js/main.js\n+++ b/C:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/js/main.js\n@@ -1,19 +1,19 @@\n const menuToggle = document.querySelector(\".menu-toggle\");\n const primaryMenu = document.querySelector(\"#primary-menu\");\n const currentYear = document.querySelector(\"#current-year\");\n \n if (menuToggle && primaryMenu) {\n   menuToggle.addEventListener(\"click\", () => {\n     const isExpanded = menuToggle.getAttribute(\"aria-expanded\") === \"true\";\n     menuToggle.setAttribute(\"aria-expanded\", String(!isExpanded));\n     menuToggle.querySelector(\".menu-toggle-label\").textContent = isExpanded\n       ? \"Open menu\"\n       : \"Close menu\";\n     primaryMenu.classList.toggle(\"is-open\", !isExpanded);\n   });\n }\n \n if (currentYear) {\n   currentYear.textContent = String(new Date().getFullYear());\n }\n \n",
                "isText": true,
                "mimeType": "text/plain"
              }
            ],
            "isError": false
          },
          "toolCallId": "call_7b32b7bfec614d27b5db3c1117e9928a",
          "toolId": "view",
          "summary": {
            "kind": "read",
            "resources": [
              {
                "uri": {
                  "$mid": 1,
                  "path": "/C:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/js/main.js",
                  "scheme": "file"
                }
              }
            ]
          },
          "startedAt": 1796844193858,
          "completedAt": 1796844194263
        },
        {
          "kind": "toolInvocationSerialized",
          "invocationMessage": {
            "value": "Running `git --no-pager status --short; Get-ChildItem -Force | Select-Object Name,Mode...`",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "isConfirmed": {
            "type": 1
          },
          "isComplete": true,
          "source": {
            "type": "internal",
            "label": "Built-In"
          },
          "toolSpecificData": {
            "kind": "terminal",
            "commandLine": {
              "original": "git --no-pager status --short; Get-ChildItem -Force | Select-Object Name,Mode; Get-Item images\\profile-photo.jpeg | Select-Object Name,Length"
            },
            "editable": false,
            "intention": "Check worktree and page assets",
            "language": "shellscript",
            "terminalToolSessionId": "{\"terminal\":\"agenthost-terminal://shell/5327a6bb-8a5d-4614-82eb-4bfab2b1537f/call_8ff0a507bc464276b7f1bcc1361a1c8e?%7B%22storage%22%3A%22ahp-session%3A%2F5327a6bb-8a5d-4614-82eb-4bfab2b1537f%22%2C%22session%22%3A%22ahp-session%3A%2F5327a6bb-8a5d-4614-82eb-4bfab2b1537f%22%2C%22chat%22%3A%22ahp-chat%3A%2F0d96e351-afad-4de1-9785-c2622fc9dea3%22%2C%22toolCallId%22%3A%22call_8ff0a507bc464276b7f1bcc1361a1c8e%22%7D\",\"session\":\"ahp-session:/5327a6bb-8a5d-4614-82eb-4bfab2b1537f\"}",
            "terminalCommandUri": {
              "$mid": 1,
              "path": "/5327a6bb-8a5d-4614-82eb-4bfab2b1537f/call_8ff0a507bc464276b7f1bcc1361a1c8e",
              "scheme": "agenthost-terminal",
              "authority": "shell",
              "query": "{\"storage\":\"ahp-session:/5327a6bb-8a5d-4614-82eb-4bfab2b1537f\",\"session\":\"ahp-session:/5327a6bb-8a5d-4614-82eb-4bfab2b1537f\",\"chat\":\"ahp-chat:/0d96e351-afad-4de1-9785-c2622fc9dea3\",\"toolCallId\":\"call_8ff0a507bc464276b7f1bcc1361a1c8e\"}"
            },
            "isPty": false,
            "terminalCommandOutput": {
              "text": "?? chat3.md\r\n\r\nName               Mode  \r\n----               ----  \r\n.git               darh-l\r\ncss                dar--l\r\nimages             dar--l\r\njs                 dar--l\r\nchat1.md           -a---l\r\nchat2.md           -a---l\r\nchat3.md           -a---l\r\nindex.html         -a---l\r\nREADME.md          -a---l\r\nprofile-photo.jpeg       \r\n\r\n\r\n"
            },
            "terminalCommandState": {
              "exitCode": 0
            }
          },
          "toolCallId": "call_8ff0a507bc464276b7f1bcc1361a1c8e",
          "toolId": "powershell",
          "summary": {
            "kind": "command"
          },
          "startedAt": 1796844193867,
          "completedAt": 1796844196242
        },
        {
          "kind": "thinking",
          "id": "d0b08e2d-4cb0-463a-8bf9-cabc529ce806",
          "value": "**Considering accessibility in text reveal**\n\nI’m exploring how to implement a welcome description with accessibility in mind, specifically using spans and aria-labels. I wonder about screen reader compatibility when using inline spans; perhaps hiding them could be a risk. There’s the idea of creating visually hidden text for readers, but it’s crucial to keep the words accessible. I’m considering using `aria-hidden=\"true\"` for spans to help with this, while making sure the overall text remains readable for assistive tech.\n\n**Considering animation setup**\n\nI'm thinking about using fixed color palettes and allowing for random distances in my design. It seems like a fun way to test units. I also need to include an animation for the firework burst that lasts 900 milliseconds with a cubic-bezier timing function, and I want to add unique delays for each animation. This could create an engaging visual effect, but I need to ensure everything works smoothly together!\n\n**Considering header positioning**\n\nI’m thinking about the header's `position` property. Using `relative` generally helps with positioning it correctly, but `absolute` might look to the nearest ancestor, which could be tricky. The `top 71` is working, but it’s essential to understand the context better, possibly in relation to the viewport or root. Setting the header's position to `relative` seems like a standard approach, and I also need to remember to add `aria-current` to the pages for accessibility reasons.",
          "reasoningTimingSource": "provider",
          "reasoningStartedAt": 1796844201266,
          "reasoningDurationMs": 15680
        },
        {
          "value": "I’ve confirmed the current nav and footer can be reused. Next I’m adding the scroll-triggered title burst and word-by-word reveal, with a no-animation fallback for reduced motion or browsers without `IntersectionObserver`.",
          "isTrusted": false,
          "supportThemeIcons": false,
          "supportHtml": false
        },
        {
          "kind": "toolInvocationSerialized",
          "presentation": "hidden",
          "invocationMessage": {
            "value": "Edit [](file:///c%3A/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/index.html)",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "pastTenseMessage": {
            "value": "Edit [](file:///c%3A/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/index.html)",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "isConfirmed": {
            "type": 1
          },
          "isComplete": true,
          "source": {
            "type": "internal",
            "label": "Built-In"
          },
          "toolCallId": "custom_call_129153fa1f31451a88e6373b1c5a2060",
          "toolId": "apply_patch",
          "summary": {
            "kind": "edit",
            "resources": [
              {
                "uri": {
                  "$mid": 1,
                  "external": "file:///c%3A/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/index.html",
                  "path": "/c:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/index.html",
                  "scheme": "file"
                }
              }
            ]
          },
          "startedAt": 1796844217341,
          "completedAt": 1796844220920
        },
        {
          "kind": "externalEdit",
          "uri": {
            "$mid": 1,
            "fsPath": "c:\\Users\\duygu\\OneDrive\\Dokumente\\duyghuasgarzade.github.io\\index.html",
            "_sep": 1,
            "external": "file:///c%3A/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/index.html",
            "path": "/c:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/index.html",
            "scheme": "file"
          },
          "editKind": "edit",
          "beforeContentUri": {
            "$mid": 1,
            "path": "/c:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/index.html",
            "scheme": "vscode-agent-host",
            "authority": "local",
            "query": "_ah=eyJzY2hlbWUiOiJzZXNzaW9uLWRiIiwicXVlcnkiOiJ7XCJzZXNzaW9uVXJpXCI6XCJhaHAtc2Vzc2lvbjovNTMyN2E2YmItOGE1ZC00NjE0LTgyZWItNGJmYWIyYjE1MzdmXCIsXCJ0b29sQ2FsbElkXCI6XCJjdXN0b21fY2FsbF8xMjkxNTNmYTFmMzE0NTFhODhlNjM3M2IxYzVhMjA2MFwiLFwiZmlsZVBhdGhcIjpcImM6XFxcXFVzZXJzXFxcXGR1eWd1XFxcXE9uZURyaXZlXFxcXERva3VtZW50ZVxcXFxkdXlnaHVhc2dhcnphZGUuZ2l0aHViLmlvXFxcXGluZGV4Lmh0bWxcIixcInBhcnRcIjpcImJlZm9yZVwifSIsImNvbnRlbnRSZWYiOnRydWUsImZpbGVVcmkiOiJmaWxlOi8vL2MlM0EvVXNlcnMvZHV5Z3UvT25lRHJpdmUvRG9rdW1lbnRlL2R1eWdodWFzZ2FyemFkZS5naXRodWIuaW8vaW5kZXguaHRtbCJ9"
          },
          "afterContentUri": {
            "$mid": 1,
            "path": "/c:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/index.html",
            "scheme": "vscode-agent-host",
            "authority": "local",
            "query": "_ah=eyJzY2hlbWUiOiJzZXNzaW9uLWRiIiwicXVlcnkiOiJ7XCJzZXNzaW9uVXJpXCI6XCJhaHAtc2Vzc2lvbjovNTMyN2E2YmItOGE1ZC00NjE0LTgyZWItNGJmYWIyYjE1MzdmXCIsXCJ0b29sQ2FsbElkXCI6XCJjdXN0b21fY2FsbF8xMjkxNTNmYTFmMzE0NTFhODhlNjM3M2IxYzVhMjA2MFwiLFwiZmlsZVBhdGhcIjpcImM6XFxcXFVzZXJzXFxcXGR1eWd1XFxcXE9uZURyaXZlXFxcXERva3VtZW50ZVxcXFxkdXlnaHVhc2dhcnphZGUuZ2l0aHViLmlvXFxcXGluZGV4Lmh0bWxcIixcInBhcnRcIjpcImFmdGVyXCJ9IiwiY29udGVudFJlZiI6dHJ1ZSwiZmlsZVVyaSI6ImZpbGU6Ly8vYyUzQS9Vc2Vycy9kdXlndS9PbmVEcml2ZS9Eb2t1bWVudGUvZHV5Z2h1YXNnYXJ6YWRlLmdpdGh1Yi5pby9pbmRleC5odG1sIn0"
          },
          "diff": {
            "added": 25,
            "removed": 3
          },
          "undoStopId": "custom_call_129153fa1f31451a88e6373b1c5a2060"
        },
        {
          "kind": "toolInvocationSerialized",
          "presentation": "hidden",
          "invocationMessage": {
            "value": "Edit [](file:///c%3A/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/css/style.css)",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "pastTenseMessage": {
            "value": "Edit [](file:///c%3A/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/css/style.css)",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "isConfirmed": {
            "type": 1
          },
          "isComplete": true,
          "source": {
            "type": "internal",
            "label": "Built-In"
          },
          "toolCallId": "custom_call_728ce43ecf034e93b7f9910e76046624",
          "toolId": "apply_patch",
          "summary": {
            "kind": "edit",
            "resources": [
              {
                "uri": {
                  "$mid": 1,
                  "external": "file:///c%3A/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/css/style.css",
                  "path": "/c:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/css/style.css",
                  "scheme": "file"
                }
              }
            ]
          },
          "startedAt": 1796844226566,
          "completedAt": 1796844235096
        },
        {
          "kind": "externalEdit",
          "uri": {
            "$mid": 1,
            "fsPath": "c:\\Users\\duygu\\OneDrive\\Dokumente\\duyghuasgarzade.github.io\\css\\style.css",
            "_sep": 1,
            "external": "file:///c%3A/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/css/style.css",
            "path": "/c:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/css/style.css",
            "scheme": "file"
          },
          "editKind": "edit",
          "beforeContentUri": {
            "$mid": 1,
            "external": "vscode-agent-host://local/c%3A/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/css/style.css?_ah%3DeyJzY2hlbWUiOiJzZXNzaW9uLWRiIiwicXVlcnkiOiJ7XCJzZXNzaW9uVXJpXCI6XCJhaHAtc2Vzc2lvbjovNTMyN2E2YmItOGE1ZC00NjE0LTgyZWItNGJmYWIyYjE1MzdmXCIsXCJ0b29sQ2FsbElkXCI6XCJjdXN0b21fY2FsbF83MjhjZTQzZWNmMDM0ZTkzYjdmOTkxMGU3NjA0NjYyNFwiLFwiZmlsZVBhdGhcIjpcImM6XFxcXFVzZXJzXFxcXGR1eWd1XFxcXE9uZURyaXZlXFxcXERva3VtZW50ZVxcXFxkdXlnaHVhc2dhcnphZGUuZ2l0aHViLmlvXFxcXGNzc1xcXFxzdHlsZS5jc3NcIixcInBhcnRcIjpcImJlZm9yZVwifSIsImNvbnRlbnRSZWYiOnRydWUsImZpbGVVcmkiOiJmaWxlOi8vL2MlM0EvVXNlcnMvZHV5Z3UvT25lRHJpdmUvRG9rdW1lbnRlL2R1eWdodWFzZ2FyemFkZS5naXRodWIuaW8vY3NzL3N0eWxlLmNzcyJ9",
            "path": "/c:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/css/style.css",
            "scheme": "vscode-agent-host",
            "authority": "local",
            "query": "_ah=eyJzY2hlbWUiOiJzZXNzaW9uLWRiIiwicXVlcnkiOiJ7XCJzZXNzaW9uVXJpXCI6XCJhaHAtc2Vzc2lvbjovNTMyN2E2YmItOGE1ZC00NjE0LTgyZWItNGJmYWIyYjE1MzdmXCIsXCJ0b29sQ2FsbElkXCI6XCJjdXN0b21fY2FsbF83MjhjZTQzZWNmMDM0ZTkzYjdmOTkxMGU3NjA0NjYyNFwiLFwiZmlsZVBhdGhcIjpcImM6XFxcXFVzZXJzXFxcXGR1eWd1XFxcXE9uZURyaXZlXFxcXERva3VtZW50ZVxcXFxkdXlnaHVhc2dhcnphZGUuZ2l0aHViLmlvXFxcXGNzc1xcXFxzdHlsZS5jc3NcIixcInBhcnRcIjpcImJlZm9yZVwifSIsImNvbnRlbnRSZWYiOnRydWUsImZpbGVVcmkiOiJmaWxlOi8vL2MlM0EvVXNlcnMvZHV5Z3UvT25lRHJpdmUvRG9rdW1lbnRlL2R1eWdodWFzZ2FyemFkZS5naXRodWIuaW8vY3NzL3N0eWxlLmNzcyJ9"
          },
          "afterContentUri": {
            "$mid": 1,
            "external": "vscode-agent-host://local/c%3A/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/css/style.css?_ah%3DeyJzY2hlbWUiOiJzZXNzaW9uLWRiIiwicXVlcnkiOiJ7XCJzZXNzaW9uVXJpXCI6XCJhaHAtc2Vzc2lvbjovNTMyN2E2YmItOGE1ZC00NjE0LTgyZWItNGJmYWIyYjE1MzdmXCIsXCJ0b29sQ2FsbElkXCI6XCJjdXN0b21fY2FsbF83MjhjZTQzZWNmMDM0ZTkzYjdmOTkxMGU3NjA0NjYyNFwiLFwiZmlsZVBhdGhcIjpcImM6XFxcXFVzZXJzXFxcXGR1eWd1XFxcXE9uZURyaXZlXFxcXERva3VtZW50ZVxcXFxkdXlnaHVhc2dhcnphZGUuZ2l0aHViLmlvXFxcXGNzc1xcXFxzdHlsZS5jc3NcIixcInBhcnRcIjpcImFmdGVyXCJ9IiwiY29udGVudFJlZiI6dHJ1ZSwiZmlsZVVyaSI6ImZpbGU6Ly8vYyUzQS9Vc2Vycy9kdXlndS9PbmVEcml2ZS9Eb2t1bWVudGUvZHV5Z2h1YXNnYXJ6YWRlLmdpdGh1Yi5pby9jc3Mvc3R5bGUuY3NzIn0",
            "path": "/c:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/css/style.css",
            "scheme": "vscode-agent-host",
            "authority": "local",
            "query": "_ah=eyJzY2hlbWUiOiJzZXNzaW9uLWRiIiwicXVlcnkiOiJ7XCJzZXNzaW9uVXJpXCI6XCJhaHAtc2Vzc2lvbjovNTMyN2E2YmItOGE1ZC00NjE0LTgyZWItNGJmYWIyYjE1MzdmXCIsXCJ0b29sQ2FsbElkXCI6XCJjdXN0b21fY2FsbF83MjhjZTQzZWNmMDM0ZTkzYjdmOTkxMGU3NjA0NjYyNFwiLFwiZmlsZVBhdGhcIjpcImM6XFxcXFVzZXJzXFxcXGR1eWd1XFxcXE9uZURyaXZlXFxcXERva3VtZW50ZVxcXFxkdXlnaHVhc2dhcnphZGUuZ2l0aHViLmlvXFxcXGNzc1xcXFxzdHlsZS5jc3NcIixcInBhcnRcIjpcImFmdGVyXCJ9IiwiY29udGVudFJlZiI6dHJ1ZSwiZmlsZVVyaSI6ImZpbGU6Ly8vYyUzQS9Vc2Vycy9kdXlndS9PbmVEcml2ZS9Eb2t1bWVudGUvZHV5Z2h1YXNnYXJ6YWRlLmdpdGh1Yi5pby9jc3Mvc3R5bGUuY3NzIn0"
          },
          "diff": {
            "added": 154,
            "removed": 13
          },
          "undoStopId": "custom_call_728ce43ecf034e93b7f9910e76046624"
        },
        {
          "kind": "thinking",
          "id": "a707e70f-5816-4e0d-abc9-970ffde6d31d",
          "value": "**Updating CSS for Responsiveness**\n\nI need to make some updates to the CSS to ensure it's responsive and accommodates reduced motion preferences. The current mobile `.hero-photo` has a width of min 82vw and doesn’t adjust height properly, leading to an oval shape. I might change the settings to set width and height dynamically for better responsiveness. Also, I should consider the layout for mobile sections and ensure elements like the `.welcome-section` and navigation buttons meet accessibility standards.\n\n**Enhancing the Placeholder Page**\n\nI’m considering adding a CSS update for the `.placeholder-page` to set a minimum height of 560px, display it as a grid, center the content, and include some padding. Also, I might want to add JavaScript interactions, particularly around a fireworks effect, but I think I'll tackle that after addressing the CSS responsiveness. It feels like this will create a smoother user experience while maintaining a visually appealing layout.",
          "reasoningTimingSource": "provider",
          "reasoningStartedAt": 1796844237708,
          "reasoningDurationMs": 1909
        },
        {
          "kind": "toolInvocationSerialized",
          "presentation": "hidden",
          "invocationMessage": {
            "value": "Edit [](file:///c%3A/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/css/style.css)",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "pastTenseMessage": {
            "value": "Edit [](file:///c%3A/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/css/style.css)",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "isConfirmed": {
            "type": 1
          },
          "isComplete": true,
          "source": {
            "type": "internal",
            "label": "Built-In"
          },
          "toolCallId": "custom_call_13efa2946d31424e9576c983056cbf38",
          "toolId": "apply_patch",
          "summary": {
            "kind": "edit",
            "resources": [
              {
                "uri": {
                  "$mid": 1,
                  "external": "file:///c%3A/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/css/style.css",
                  "path": "/c:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/css/style.css",
                  "scheme": "file"
                }
              }
            ]
          },
          "startedAt": 1796844239754,
          "completedAt": 1796844241696
        },
        {
          "kind": "externalEdit",
          "uri": {
            "$mid": 1,
            "fsPath": "c:\\Users\\duygu\\OneDrive\\Dokumente\\duyghuasgarzade.github.io\\css\\style.css",
            "_sep": 1,
            "external": "file:///c%3A/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/css/style.css",
            "path": "/c:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/css/style.css",
            "scheme": "file"
          },
          "editKind": "edit",
          "beforeContentUri": {
            "$mid": 1,
            "external": "vscode-agent-host://local/c%3A/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/css/style.css?_ah%3DeyJzY2hlbWUiOiJzZXNzaW9uLWRiIiwicXVlcnkiOiJ7XCJzZXNzaW9uVXJpXCI6XCJhaHAtc2Vzc2lvbjovNTMyN2E2YmItOGE1ZC00NjE0LTgyZWItNGJmYWIyYjE1MzdmXCIsXCJ0b29sQ2FsbElkXCI6XCJjdXN0b21fY2FsbF8xM2VmYTI5NDZkMzE0MjRlOTU3NmM5ODMwNTZjYmYzOFwiLFwiZmlsZVBhdGhcIjpcImM6XFxcXFVzZXJzXFxcXGR1eWd1XFxcXE9uZURyaXZlXFxcXERva3VtZW50ZVxcXFxkdXlnaHVhc2dhcnphZGUuZ2l0aHViLmlvXFxcXGNzc1xcXFxzdHlsZS5jc3NcIixcInBhcnRcIjpcImJlZm9yZVwifSIsImNvbnRlbnRSZWYiOnRydWUsImZpbGVVcmkiOiJmaWxlOi8vL2MlM0EvVXNlcnMvZHV5Z3UvT25lRHJpdmUvRG9rdW1lbnRlL2R1eWdodWFzZ2FyemFkZS5naXRodWIuaW8vY3NzL3N0eWxlLmNzcyJ9",
            "path": "/c:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/css/style.css",
            "scheme": "vscode-agent-host",
            "authority": "local",
            "query": "_ah=eyJzY2hlbWUiOiJzZXNzaW9uLWRiIiwicXVlcnkiOiJ7XCJzZXNzaW9uVXJpXCI6XCJhaHAtc2Vzc2lvbjovNTMyN2E2YmItOGE1ZC00NjE0LTgyZWItNGJmYWIyYjE1MzdmXCIsXCJ0b29sQ2FsbElkXCI6XCJjdXN0b21fY2FsbF8xM2VmYTI5NDZkMzE0MjRlOTU3NmM5ODMwNTZjYmYzOFwiLFwiZmlsZVBhdGhcIjpcImM6XFxcXFVzZXJzXFxcXGR1eWd1XFxcXE9uZURyaXZlXFxcXERva3VtZW50ZVxcXFxkdXlnaHVhc2dhcnphZGUuZ2l0aHViLmlvXFxcXGNzc1xcXFxzdHlsZS5jc3NcIixcInBhcnRcIjpcImJlZm9yZVwifSIsImNvbnRlbnRSZWYiOnRydWUsImZpbGVVcmkiOiJmaWxlOi8vL2MlM0EvVXNlcnMvZHV5Z3UvT25lRHJpdmUvRG9rdW1lbnRlL2R1eWdodWFzZ2FyemFkZS5naXRodWIuaW8vY3NzL3N0eWxlLmNzcyJ9"
          },
          "afterContentUri": {
            "$mid": 1,
            "external": "vscode-agent-host://local/c%3A/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/css/style.css?_ah%3DeyJzY2hlbWUiOiJzZXNzaW9uLWRiIiwicXVlcnkiOiJ7XCJzZXNzaW9uVXJpXCI6XCJhaHAtc2Vzc2lvbjovNTMyN2E2YmItOGE1ZC00NjE0LTgyZWItNGJmYWIyYjE1MzdmXCIsXCJ0b29sQ2FsbElkXCI6XCJjdXN0b21fY2FsbF8xM2VmYTI5NDZkMzE0MjRlOTU3NmM5ODMwNTZjYmYzOFwiLFwiZmlsZVBhdGhcIjpcImM6XFxcXFVzZXJzXFxcXGR1eWd1XFxcXE9uZURyaXZlXFxcXERva3VtZW50ZVxcXFxkdXlnaHVhc2dhcnphZGUuZ2l0aHViLmlvXFxcXGNzc1xcXFxzdHlsZS5jc3NcIixcInBhcnRcIjpcImFmdGVyXCJ9IiwiY29udGVudFJlZiI6dHJ1ZSwiZmlsZVVyaSI6ImZpbGU6Ly8vYyUzQS9Vc2Vycy9kdXlndS9PbmVEcml2ZS9Eb2t1bWVudGUvZHV5Z2h1YXNnYXJ6YWRlLmdpdGh1Yi5pby9jc3Mvc3R5bGUuY3NzIn0",
            "path": "/c:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/css/style.css",
            "scheme": "vscode-agent-host",
            "authority": "local",
            "query": "_ah=eyJzY2hlbWUiOiJzZXNzaW9uLWRiIiwicXVlcnkiOiJ7XCJzZXNzaW9uVXJpXCI6XCJhaHAtc2Vzc2lvbjovNTMyN2E2YmItOGE1ZC00NjE0LTgyZWItNGJmYWIyYjE1MzdmXCIsXCJ0b29sQ2FsbElkXCI6XCJjdXN0b21fY2FsbF8xM2VmYTI5NDZkMzE0MjRlOTU3NmM5ODMwNTZjYmYzOFwiLFwiZmlsZVBhdGhcIjpcImM6XFxcXFVzZXJzXFxcXGR1eWd1XFxcXE9uZURyaXZlXFxcXERva3VtZW50ZVxcXFxkdXlnaHVhc2dhcnphZGUuZ2l0aHViLmlvXFxcXGNzc1xcXFxzdHlsZS5jc3NcIixcInBhcnRcIjpcImFmdGVyXCJ9IiwiY29udGVudFJlZiI6dHJ1ZSwiZmlsZVVyaSI6ImZpbGU6Ly8vYyUzQS9Vc2Vycy9kdXlndS9PbmVEcml2ZS9Eb2t1bWVudGUvZHV5Z2h1YXNnYXJ6YWRlLmdpdGh1Yi5pby9jc3Mvc3R5bGUuY3NzIn0"
          },
          "diff": {
            "added": 54,
            "removed": 2
          },
          "undoStopId": "custom_call_13efa2946d31424e9576c983056cbf38"
        },
        {
          "kind": "toolInvocationSerialized",
          "presentation": "hidden",
          "invocationMessage": {
            "value": "Edit [](file:///c%3A/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/js/main.js)",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "pastTenseMessage": {
            "value": "Edit [](file:///c%3A/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/js/main.js)",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "isConfirmed": {
            "type": 1
          },
          "isComplete": true,
          "source": {
            "type": "internal",
            "label": "Built-In"
          },
          "toolCallId": "custom_call_fd8d1f33459e4ff894100850f72fde26",
          "toolId": "apply_patch",
          "summary": {
            "kind": "edit",
            "resources": [
              {
                "uri": {
                  "$mid": 1,
                  "external": "file:///c%3A/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/js/main.js",
                  "path": "/c:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/js/main.js",
                  "scheme": "file"
                }
              }
            ]
          },
          "startedAt": 1796844250652,
          "completedAt": 1796844255653
        },
        {
          "kind": "externalEdit",
          "uri": {
            "$mid": 1,
            "fsPath": "c:\\Users\\duygu\\OneDrive\\Dokumente\\duyghuasgarzade.github.io\\js\\main.js",
            "_sep": 1,
            "external": "file:///c%3A/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/js/main.js",
            "path": "/c:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/js/main.js",
            "scheme": "file"
          },
          "editKind": "edit",
          "beforeContentUri": {
            "$mid": 1,
            "path": "/c:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/js/main.js",
            "scheme": "vscode-agent-host",
            "authority": "local",
            "query": "_ah=eyJzY2hlbWUiOiJzZXNzaW9uLWRiIiwicXVlcnkiOiJ7XCJzZXNzaW9uVXJpXCI6XCJhaHAtc2Vzc2lvbjovNTMyN2E2YmItOGE1ZC00NjE0LTgyZWItNGJmYWIyYjE1MzdmXCIsXCJ0b29sQ2FsbElkXCI6XCJjdXN0b21fY2FsbF9mZDhkMWYzMzQ1OWU0ZmY4OTQxMDA4NTBmNzJmZGUyNlwiLFwiZmlsZVBhdGhcIjpcImM6XFxcXFVzZXJzXFxcXGR1eWd1XFxcXE9uZURyaXZlXFxcXERva3VtZW50ZVxcXFxkdXlnaHVhc2dhcnphZGUuZ2l0aHViLmlvXFxcXGpzXFxcXG1haW4uanNcIixcInBhcnRcIjpcImJlZm9yZVwifSIsImNvbnRlbnRSZWYiOnRydWUsImZpbGVVcmkiOiJmaWxlOi8vL2MlM0EvVXNlcnMvZHV5Z3UvT25lRHJpdmUvRG9rdW1lbnRlL2R1eWdodWFzZ2FyemFkZS5naXRodWIuaW8vanMvbWFpbi5qcyJ9"
          },
          "afterContentUri": {
            "$mid": 1,
            "path": "/c:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/js/main.js",
            "scheme": "vscode-agent-host",
            "authority": "local",
            "query": "_ah=eyJzY2hlbWUiOiJzZXNzaW9uLWRiIiwicXVlcnkiOiJ7XCJzZXNzaW9uVXJpXCI6XCJhaHAtc2Vzc2lvbjovNTMyN2E2YmItOGE1ZC00NjE0LTgyZWItNGJmYWIyYjE1MzdmXCIsXCJ0b29sQ2FsbElkXCI6XCJjdXN0b21fY2FsbF9mZDhkMWYzMzQ1OWU0ZmY4OTQxMDA4NTBmNzJmZGUyNlwiLFwiZmlsZVBhdGhcIjpcImM6XFxcXFVzZXJzXFxcXGR1eWd1XFxcXE9uZURyaXZlXFxcXERva3VtZW50ZVxcXFxkdXlnaHVhc2dhcnphZGUuZ2l0aHViLmlvXFxcXGpzXFxcXG1haW4uanNcIixcInBhcnRcIjpcImFmdGVyXCJ9IiwiY29udGVudFJlZiI6dHJ1ZSwiZmlsZVVyaSI6ImZpbGU6Ly8vYyUzQS9Vc2Vycy9kdXlndS9PbmVEcml2ZS9Eb2t1bWVudGUvZHV5Z2h1YXNnYXJ6YWRlLmdpdGh1Yi5pby9qcy9tYWluLmpzIn0"
          },
          "diff": {
            "added": 74,
            "removed": 0
          },
          "undoStopId": "custom_call_fd8d1f33459e4ff894100850f72fde26"
        },
        {
          "kind": "thinking",
          "id": "2dd3653b-5f2f-44e4-8c1e-a4dcf970b20f",
          "value": "**Creating web pages**\n\nI need to create two web pages, duplicating the menu and footer. They should have dynamic current year display, a placeholder title header, and the correct navigation accessibility attributes. I’ll use HTML and ensure to include the main ID for accessibility and a skip link. Also, I’ll ensure the metadata is consistent across the pages. The user requested only HTML, CSS, and JavaScript without libraries, but existing Google Fonts are an external service. I might consider removing JavaScript features from specific sections if they don't affect functionality.\n\n**Optimizing navigation anchors**\n\nI need to optimize the navigation anchors, specifically ensuring that the \"About\" page link is marked as current. This should improve the user experience by clearly indicating which page they're on. I think it’s a good idea to implement this through a patch to keep everything organized. Let’s make sure it’s correctly set up and easy to navigate!",
          "reasoningTimingSource": "provider",
          "reasoningStartedAt": 1796844258192,
          "reasoningDurationMs": 1892
        },
        {
          "kind": "toolInvocationSerialized",
          "presentation": "hidden",
          "invocationMessage": {
            "value": "Create [](file:///c%3A/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/projects.html)",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "pastTenseMessage": {
            "value": "Edit [](file:///c%3A/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/about.html), [](file:///c%3A/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/projects.html)",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "isConfirmed": {
            "type": 1
          },
          "isComplete": true,
          "source": {
            "type": "internal",
            "label": "Built-In"
          },
          "toolCallId": "custom_call_3cd0ae3dccf141cf92ef8919abd9c53e",
          "toolId": "apply_patch",
          "summary": {
            "kind": "edit",
            "resources": [
              {
                "uri": {
                  "$mid": 1,
                  "external": "file:///c%3A/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/about.html",
                  "path": "/c:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/about.html",
                  "scheme": "file"
                }
              },
              {
                "uri": {
                  "$mid": 1,
                  "external": "file:///c%3A/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/projects.html",
                  "path": "/c:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/projects.html",
                  "scheme": "file"
                }
              }
            ]
          },
          "startedAt": 1796844260218,
          "completedAt": 1796844270958
        },
        {
          "kind": "externalEdit",
          "uri": {
            "$mid": 1,
            "fsPath": "c:\\Users\\duygu\\OneDrive\\Dokumente\\duyghuasgarzade.github.io\\about.html",
            "_sep": 1,
            "external": "file:///c%3A/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/about.html",
            "path": "/c:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/about.html",
            "scheme": "file"
          },
          "editKind": "edit",
          "beforeContentUri": {
            "$mid": 1,
            "path": "/c:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/about.html",
            "scheme": "vscode-agent-host",
            "authority": "local",
            "query": "_ah=eyJzY2hlbWUiOiJzZXNzaW9uLWRiIiwicXVlcnkiOiJ7XCJzZXNzaW9uVXJpXCI6XCJhaHAtc2Vzc2lvbjovNTMyN2E2YmItOGE1ZC00NjE0LTgyZWItNGJmYWIyYjE1MzdmXCIsXCJ0b29sQ2FsbElkXCI6XCJjdXN0b21fY2FsbF8zY2QwYWUzZGNjZjE0MWNmOTJlZjg5MTlhYmQ5YzUzZVwiLFwiZmlsZVBhdGhcIjpcImM6XFxcXFVzZXJzXFxcXGR1eWd1XFxcXE9uZURyaXZlXFxcXERva3VtZW50ZVxcXFxkdXlnaHVhc2dhcnphZGUuZ2l0aHViLmlvXFxcXGFib3V0Lmh0bWxcIixcInBhcnRcIjpcImJlZm9yZVwifSIsImNvbnRlbnRSZWYiOnRydWUsImZpbGVVcmkiOiJmaWxlOi8vL2MlM0EvVXNlcnMvZHV5Z3UvT25lRHJpdmUvRG9rdW1lbnRlL2R1eWdodWFzZ2FyemFkZS5naXRodWIuaW8vYWJvdXQuaHRtbCJ9"
          },
          "afterContentUri": {
            "$mid": 1,
            "path": "/c:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/about.html",
            "scheme": "vscode-agent-host",
            "authority": "local",
            "query": "_ah=eyJzY2hlbWUiOiJzZXNzaW9uLWRiIiwicXVlcnkiOiJ7XCJzZXNzaW9uVXJpXCI6XCJhaHAtc2Vzc2lvbjovNTMyN2E2YmItOGE1ZC00NjE0LTgyZWItNGJmYWIyYjE1MzdmXCIsXCJ0b29sQ2FsbElkXCI6XCJjdXN0b21fY2FsbF8zY2QwYWUzZGNjZjE0MWNmOTJlZjg5MTlhYmQ5YzUzZVwiLFwiZmlsZVBhdGhcIjpcImM6XFxcXFVzZXJzXFxcXGR1eWd1XFxcXE9uZURyaXZlXFxcXERva3VtZW50ZVxcXFxkdXlnaHVhc2dhcnphZGUuZ2l0aHViLmlvXFxcXGFib3V0Lmh0bWxcIixcInBhcnRcIjpcImFmdGVyXCJ9IiwiY29udGVudFJlZiI6dHJ1ZSwiZmlsZVVyaSI6ImZpbGU6Ly8vYyUzQS9Vc2Vycy9kdXlndS9PbmVEcml2ZS9Eb2t1bWVudGUvZHV5Z2h1YXNnYXJ6YWRlLmdpdGh1Yi5pby9hYm91dC5odG1sIn0"
          },
          "diff": {
            "added": 51,
            "removed": 0
          },
          "undoStopId": "custom_call_3cd0ae3dccf141cf92ef8919abd9c53e"
        },
        {
          "kind": "externalEdit",
          "uri": {
            "$mid": 1,
            "fsPath": "c:\\Users\\duygu\\OneDrive\\Dokumente\\duyghuasgarzade.github.io\\projects.html",
            "_sep": 1,
            "external": "file:///c%3A/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/projects.html",
            "path": "/c:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/projects.html",
            "scheme": "file"
          },
          "editKind": "edit",
          "beforeContentUri": {
            "$mid": 1,
            "path": "/c:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/projects.html",
            "scheme": "vscode-agent-host",
            "authority": "local",
            "query": "_ah=eyJzY2hlbWUiOiJzZXNzaW9uLWRiIiwicXVlcnkiOiJ7XCJzZXNzaW9uVXJpXCI6XCJhaHAtc2Vzc2lvbjovNTMyN2E2YmItOGE1ZC00NjE0LTgyZWItNGJmYWIyYjE1MzdmXCIsXCJ0b29sQ2FsbElkXCI6XCJjdXN0b21fY2FsbF8zY2QwYWUzZGNjZjE0MWNmOTJlZjg5MTlhYmQ5YzUzZVwiLFwiZmlsZVBhdGhcIjpcImM6XFxcXFVzZXJzXFxcXGR1eWd1XFxcXE9uZURyaXZlXFxcXERva3VtZW50ZVxcXFxkdXlnaHVhc2dhcnphZGUuZ2l0aHViLmlvXFxcXHByb2plY3RzLmh0bWxcIixcInBhcnRcIjpcImJlZm9yZVwifSIsImNvbnRlbnRSZWYiOnRydWUsImZpbGVVcmkiOiJmaWxlOi8vL2MlM0EvVXNlcnMvZHV5Z3UvT25lRHJpdmUvRG9rdW1lbnRlL2R1eWdodWFzZ2FyemFkZS5naXRodWIuaW8vcHJvamVjdHMuaHRtbCJ9"
          },
          "afterContentUri": {
            "$mid": 1,
            "path": "/c:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/projects.html",
            "scheme": "vscode-agent-host",
            "authority": "local",
            "query": "_ah=eyJzY2hlbWUiOiJzZXNzaW9uLWRiIiwicXVlcnkiOiJ7XCJzZXNzaW9uVXJpXCI6XCJhaHAtc2Vzc2lvbjovNTMyN2E2YmItOGE1ZC00NjE0LTgyZWItNGJmYWIyYjE1MzdmXCIsXCJ0b29sQ2FsbElkXCI6XCJjdXN0b21fY2FsbF8zY2QwYWUzZGNjZjE0MWNmOTJlZjg5MTlhYmQ5YzUzZVwiLFwiZmlsZVBhdGhcIjpcImM6XFxcXFVzZXJzXFxcXGR1eWd1XFxcXE9uZURyaXZlXFxcXERva3VtZW50ZVxcXFxkdXlnaHVhc2dhcnphZGUuZ2l0aHViLmlvXFxcXHByb2plY3RzLmh0bWxcIixcInBhcnRcIjpcImFmdGVyXCJ9IiwiY29udGVudFJlZiI6dHJ1ZSwiZmlsZVVyaSI6ImZpbGU6Ly8vYyUzQS9Vc2Vycy9kdXlndS9PbmVEcml2ZS9Eb2t1bWVudGUvZHV5Z2h1YXNnYXJ6YWRlLmdpdGh1Yi5pby9wcm9qZWN0cy5odG1sIn0"
          },
          "diff": {
            "added": 51,
            "removed": 0
          },
          "undoStopId": "custom_call_3cd0ae3dccf141cf92ef8919abd9c53e"
        },
        {
          "kind": "toolInvocationSerialized",
          "invocationMessage": "Check JavaScript syntax",
          "isConfirmed": {
            "type": 4,
            "selectedButton": "allow-once",
            "selectedButtonKind": "approve"
          },
          "isComplete": true,
          "source": {
            "type": "internal",
            "label": "Built-In"
          },
          "toolSpecificData": {
            "kind": "terminal",
            "commandLine": {
              "original": "node --check js\\main.js"
            },
            "editable": false,
            "intention": "Check JavaScript syntax",
            "language": "shellscript",
            "terminalToolSessionId": "{\"terminal\":\"agenthost-terminal://shell/5327a6bb-8a5d-4614-82eb-4bfab2b1537f/call_f7174552c7b7400da9d7e81b7199dd7f?%7B%22storage%22%3A%22ahp-session%3A%2F5327a6bb-8a5d-4614-82eb-4bfab2b1537f%22%2C%22session%22%3A%22ahp-session%3A%2F5327a6bb-8a5d-4614-82eb-4bfab2b1537f%22%2C%22chat%22%3A%22ahp-chat%3A%2F0d96e351-afad-4de1-9785-c2622fc9dea3%22%2C%22toolCallId%22%3A%22call_f7174552c7b7400da9d7e81b7199dd7f%22%7D\",\"session\":\"ahp-session:/5327a6bb-8a5d-4614-82eb-4bfab2b1537f\"}",
            "terminalCommandUri": {
              "$mid": 1,
              "path": "/5327a6bb-8a5d-4614-82eb-4bfab2b1537f/call_f7174552c7b7400da9d7e81b7199dd7f",
              "scheme": "agenthost-terminal",
              "authority": "shell",
              "query": "{\"storage\":\"ahp-session:/5327a6bb-8a5d-4614-82eb-4bfab2b1537f\",\"session\":\"ahp-session:/5327a6bb-8a5d-4614-82eb-4bfab2b1537f\",\"chat\":\"ahp-chat:/0d96e351-afad-4de1-9785-c2622fc9dea3\",\"toolCallId\":\"call_f7174552c7b7400da9d7e81b7199dd7f\"}"
            },
            "isPty": false,
            "terminalCommandOutput": {
              "text": "node : The term 'node' is not recognized as the name of a cmdlet, function, script file, or operable program. Check \r\nthe spelling of the name, or if a path was included, verify that the path is correct and try again.\r\nAt line:2 char:1\r\n+ node --check js\\main.js\r\n+ ~~~~\r\n    + CategoryInfo          : ObjectNotFound: (node:String) [], CommandNotFoundException\r\n    + FullyQualifiedErrorId : CommandNotFoundException\r\n \r\n"
            },
            "terminalCommandState": {
              "exitCode": 1
            }
          },
          "toolCallId": "call_f7174552c7b7400da9d7e81b7199dd7f",
          "toolId": "powershell",
          "summary": {
            "kind": "failed"
          },
          "startedAt": 1796844274371,
          "completedAt": 1796844287103
        },
        {
          "kind": "toolInvocationSerialized",
          "invocationMessage": {
            "value": "Running `git --no-pager diff --check; git --no-pager status --short; git --no-pager di...`",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "isConfirmed": {
            "type": 1
          },
          "isComplete": true,
          "source": {
            "type": "internal",
            "label": "Built-In"
          },
          "toolSpecificData": {
            "kind": "terminal",
            "commandLine": {
              "original": "git --no-pager diff --check; git --no-pager status --short; git --no-pager diff --stat"
            },
            "editable": false,
            "intention": "Check whitespace and changed-file summary",
            "language": "shellscript",
            "terminalToolSessionId": "{\"terminal\":\"agenthost-terminal://shell/5327a6bb-8a5d-4614-82eb-4bfab2b1537f/call_e6cf49d5c8d34f469127c8746d1d40e0?%7B%22storage%22%3A%22ahp-session%3A%2F5327a6bb-8a5d-4614-82eb-4bfab2b1537f%22%2C%22session%22%3A%22ahp-session%3A%2F5327a6bb-8a5d-4614-82eb-4bfab2b1537f%22%2C%22chat%22%3A%22ahp-chat%3A%2F0d96e351-afad-4de1-9785-c2622fc9dea3%22%2C%22toolCallId%22%3A%22call_e6cf49d5c8d34f469127c8746d1d40e0%22%7D\",\"session\":\"ahp-session:/5327a6bb-8a5d-4614-82eb-4bfab2b1537f\"}",
            "terminalCommandUri": {
              "$mid": 1,
              "path": "/5327a6bb-8a5d-4614-82eb-4bfab2b1537f/call_e6cf49d5c8d34f469127c8746d1d40e0",
              "scheme": "agenthost-terminal",
              "authority": "shell",
              "query": "{\"storage\":\"ahp-session:/5327a6bb-8a5d-4614-82eb-4bfab2b1537f\",\"session\":\"ahp-session:/5327a6bb-8a5d-4614-82eb-4bfab2b1537f\",\"chat\":\"ahp-chat:/0d96e351-afad-4de1-9785-c2622fc9dea3\",\"toolCallId\":\"call_e6cf49d5c8d34f469127c8746d1d40e0\"}"
            },
            "isPty": false,
            "terminalCommandOutput": {
              "text": " M css/style.css\r\n M index.html\r\n M js/main.js\r\n?? about.html\r\n?? chat3.md\r\n?? projects.html\r\n css/style.css | 223 ++++++++++++++++++++++++++++++++++++++++++++++++++++++----\r\n index.html    |  28 +++++++-\r\n js/main.js    |  74 +++++++++++++++++++\r\n 3 files changed, 307 insertions(+), 18 deletions(-)\r\n"
            },
            "terminalCommandState": {
              "exitCode": 0
            }
          },
          "toolCallId": "call_e6cf49d5c8d34f469127c8746d1d40e0",
          "toolId": "powershell",
          "summary": {
            "kind": "command"
          },
          "startedAt": 1796844274423,
          "completedAt": 1796844276716
        },
        {
          "kind": "toolInvocationSerialized",
          "invocationMessage": "Check common page requirements",
          "isConfirmed": {
            "type": 4,
            "selectedButton": "allow-once",
            "selectedButtonKind": "approve"
          },
          "isComplete": true,
          "source": {
            "type": "internal",
            "label": "Built-In"
          },
          "toolSpecificData": {
            "kind": "terminal",
            "commandLine": {
              "original": "$files = @('index.html', 'about.html', 'projects.html'); foreach ($file in $files) { $html = Get-Content -Raw $file; if ($html -notmatch '<html lang=\"en\">' -or $html -notmatch 'Main navigation' -or $html -notmatch 'github-link' -or $html -notmatch 'js/main.js') { throw \"Required shared page elements missing in $file\" } }; if (-not (Test-Path 'images\\profile-photo.jpeg')) { throw 'Profile image is missing.' }; Write-Output 'All pages have English metadata, navigation, footer, script, and local image checks passed.'"
            },
            "editable": false,
            "intention": "Check common page requirements",
            "language": "shellscript",
            "terminalToolSessionId": "{\"terminal\":\"agenthost-terminal://shell/5327a6bb-8a5d-4614-82eb-4bfab2b1537f/call_448acc9bb4334919a881cca68253953d?%7B%22storage%22%3A%22ahp-session%3A%2F5327a6bb-8a5d-4614-82eb-4bfab2b1537f%22%2C%22session%22%3A%22ahp-session%3A%2F5327a6bb-8a5d-4614-82eb-4bfab2b1537f%22%2C%22chat%22%3A%22ahp-chat%3A%2F0d96e351-afad-4de1-9785-c2622fc9dea3%22%2C%22toolCallId%22%3A%22call_448acc9bb4334919a881cca68253953d%22%7D\",\"session\":\"ahp-session:/5327a6bb-8a5d-4614-82eb-4bfab2b1537f\"}",
            "terminalCommandUri": {
              "$mid": 1,
              "path": "/5327a6bb-8a5d-4614-82eb-4bfab2b1537f/call_448acc9bb4334919a881cca68253953d",
              "scheme": "agenthost-terminal",
              "authority": "shell",
              "query": "{\"storage\":\"ahp-session:/5327a6bb-8a5d-4614-82eb-4bfab2b1537f\",\"session\":\"ahp-session:/5327a6bb-8a5d-4614-82eb-4bfab2b1537f\",\"chat\":\"ahp-chat:/0d96e351-afad-4de1-9785-c2622fc9dea3\",\"toolCallId\":\"call_448acc9bb4334919a881cca68253953d\"}"
            },
            "isPty": false,
            "terminalCommandOutput": {
              "text": "All pages have English metadata, navigation, footer, script, and local image checks passed.\r\n"
            },
            "terminalCommandState": {
              "exitCode": 0
            }
          },
          "toolCallId": "call_448acc9bb4334919a881cca68253953d",
          "toolId": "powershell",
          "summary": {
            "kind": "command"
          },
          "startedAt": 1796844274495,
          "completedAt": 1796844280265
        },
        {
          "kind": "toolInvocationSerialized",
          "invocationMessage": "Search Tools",
          "isConfirmed": {
            "type": 1
          },
          "isComplete": true,
          "source": {
            "type": "internal",
            "label": "Built-In"
          },
          "toolCallId": "call_f02d20584f744d7b9d9b18ed02cc82db",
          "toolId": "tool_search",
          "startedAt": 1796844289286,
          "completedAt": 1796844290456
        },
        {
          "kind": "thinking",
          "id": "2918b916-d8fe-4088-a4c3-5cd750163f7b",
          "value": "**Testing timing with tools**\n\nI think the timing tool might return quickly. I could start by testing it once to evaluate how many particles get appended using MutationObserver with closure. After the initial trigger, I can inspect if the class is-animated and observe if the scroll out/in class remains. I could retain the state and check the `children length` after removal, but I need to count cumulative instrumentation. Using page.evaluate to set `window.__particleCount` might work since I can access the window inside it.",
          "reasoningTimingSource": "provider",
          "reasoningStartedAt": 1796844296382,
          "reasoningDurationMs": 2561,
          "generatedTitle": "Testing timing with tools"
        },
        {
          "kind": "toolInvocationSerialized",
          "invocationMessage": {
            "value": "Reloading [Browser](vscode-browser:/7546704c-80b0-4ab7-a116-c76ded9b101a?vscodeLinkType=browser)",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "pastTenseMessage": {
            "value": "Reloaded [Browser](vscode-browser:/7546704c-80b0-4ab7-a116-c76ded9b101a?vscodeLinkType=browser)",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "isConfirmed": {
            "type": 1
          },
          "isComplete": true,
          "source": {
            "type": "internal",
            "label": "Built-In"
          },
          "icon": {
            "id": "refresh"
          },
          "toolCallId": "call_6cd9f9b30aff4f09833f8cae6f48a65a",
          "toolId": "navigate_page",
          "startedAt": 1796844299028,
          "completedAt": 1796844299703
        },
        {
          "kind": "toolInvocationSerialized",
          "invocationMessage": {
            "value": "Running Playwright code...",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "pastTenseMessage": {
            "value": "Ran Playwright code",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "isConfirmed": {
            "type": 3,
            "scope": "session"
          },
          "isComplete": true,
          "source": {
            "type": "internal",
            "label": "Built-In"
          },
          "icon": {
            "id": "terminal"
          },
          "resultDetails": {
            "input": "await page.emulateMedia({ reducedMotion: \"no-preference\" }); await page.setViewportSize({ width: 1280, height: 650 }); await page.reload(); const before = await page.evaluate(() => ({ armed: document.querySelector('.welcome-title').classList.contains('is-armed'), image: { width: Math.round(document.querySelector('.hero-photo').getBoundingClientRect().width), height: Math.round(document.querySelector('.hero-photo').getBoundingClientRect().height), fit: getComputedStyle(document.querySelector('.hero-photo')).objectFit } })); await page.evaluate(() => { window.__particleAdds = 0; new MutationObserver((records) => records.forEach((record) => record.addedNodes.forEach((node) => { if (node.classList && node.classList.contains('firework-particle')) window.__particleAdds += 1; }))).observe(document.querySelector('.fireworks'), { childList: true }); }); await page.locator('.welcome-title').scrollIntoViewIfNeeded(); await page.waitForTimeout(200); const firstTrigger = await page.evaluate(() => ({ animated: document.querySelector('.welcome-title').classList.contains('is-animated'), particleCount: window.__particleAdds, words: document.querySelectorAll('.reveal-word').length, wordsRevealed: document.querySelector('.welcome-description').classList.contains('is-revealed') })); await page.evaluate(() => window.scrollTo(0, 0)); await page.waitForTimeout(100); await page.locator('.welcome-title').scrollIntoViewIfNeeded(); await page.waitForTimeout(150); const afterSecondView = await page.evaluate(() => window.__particleAdds); await page.waitForTimeout(1100); const finished = await page.evaluate(() => ({ particlesRemaining: document.querySelectorAll('.firework-particle').length, descriptionVisible: getComputedStyle(document.querySelector('.reveal-word')).opacity })); await page.setViewportSize({ width: 390, height: 844 }); await page.reload(); const mobile = await page.evaluate(() => ({ width: Math.round(document.querySelector('.hero-photo').getBoundingClientRect().width), height: Math.round(document.querySelector('.hero-photo').getBoundingClientRect().height), overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth, cards: getComputedStyle(document.querySelector('.feature-cards')).gridTemplateColumns })); await page.emulateMedia({ reducedMotion: \"reduce\" }); await page.reload(); const reducedMotion = await page.evaluate(() => ({ armed: document.querySelector('.welcome-title').classList.contains('is-armed'), splitWords: document.querySelectorAll('.reveal-word').length, titleOpacity: getComputedStyle(document.querySelector('.welcome-title')).opacity })); await page.emulateMedia({ reducedMotion: \"no-preference\" }); return { before, firstTrigger, afterSecondView, finished, mobile, reducedMotion };",
            "inputLanguage": "javascript",
            "output": [
              {
                "type": "embed",
                "isText": true,
                "value": "{\n  \"before\": {\n    \"armed\": true,\n    \"image\": {\n      \"width\": 280,\n      \"height\": 280,\n      \"fit\": \"cover\"\n    }\n  },\n  \"firstTrigger\": {\n    \"animated\": true,\n    \"particleCount\": 24,\n    \"words\": 13,\n    \"wordsRevealed\": true\n  },\n  \"afterSecondView\": 24,\n  \"finished\": {\n    \"particlesRemaining\": 0,\n    \"descriptionVisible\": \"1\"\n  },\n  \"mobile\": {\n    \"width\": 280,\n    \"height\": 280,\n    \"overflow\": false,\n    \"cards\": \"338.667px\"\n  },\n  \"reducedMotion\": {\n    \"armed\": false,\n    \"splitWords\": 0,\n    \"titleOpacity\": \"1\"\n  }\n}"
              }
            ],
            "isError": false
          },
          "toolCallId": "call_b2090fb29be54b9891116cffa2e7a0ca",
          "toolId": "run_playwright_code",
          "startedAt": 1796844314495,
          "completedAt": 1796844317717
        },
        {
          "value": "The browser confirms the burst triggers once, the 13 words reveal, the photo stays circular at desktop and mobile sizes, and reduced-motion mode leaves content visible without animation. I’m checking both placeholder pages and mobile navigation before wrapping up.",
          "isTrusted": false,
          "supportThemeIcons": false,
          "supportHtml": false
        },
        {
          "kind": "toolInvocationSerialized",
          "invocationMessage": {
            "value": "Running Playwright code...",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "pastTenseMessage": {
            "value": "Ran Playwright code",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "isConfirmed": {
            "type": 3,
            "scope": "session"
          },
          "isComplete": true,
          "source": {
            "type": "internal",
            "label": "Built-In"
          },
          "icon": {
            "id": "terminal"
          },
          "resultDetails": {
            "input": "await page.goto('file:///C:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/about.html'); const about = await page.evaluate(() => ({ title: document.title, heading: document.querySelector('main h1')?.textContent, current: document.querySelector('[aria-current=\"page\"]')?.textContent, footer: Boolean(document.querySelector('.site-footer')) })); await page.locator('.menu-toggle').click(); const menu = await page.evaluate(() => ({ expanded: document.querySelector('.menu-toggle').getAttribute('aria-expanded'), open: document.querySelector('#primary-menu').classList.contains('is-open') })); await page.goto('file:///C:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/projects.html'); const projects = await page.evaluate(() => ({ title: document.title, heading: document.querySelector('main h1')?.textContent, current: document.querySelector('[aria-current=\"page\"]')?.textContent, footer: Boolean(document.querySelector('.site-footer')) })); return { about, mobileMenu: menu, projects };",
            "inputLanguage": "javascript",
            "output": [
              {
                "type": "embed",
                "isText": true,
                "value": "{\n  \"about\": {\n    \"title\": \"About | Duyghu Asgarzade\",\n    \"heading\": \"About\",\n    \"current\": \"About\",\n    \"footer\": true\n  },\n  \"mobileMenu\": {\n    \"expanded\": \"true\",\n    \"open\": true\n  },\n  \"projects\": {\n    \"title\": \"Projects | Duyghu Asgarzade\",\n    \"heading\": \"Projects\",\n    \"current\": \"Projects\",\n    \"footer\": true\n  }\n}"
              }
            ],
            "isError": false
          },
          "toolCallId": "call_eace5bfccb724ceb81c1503c78aa2304",
          "toolId": "run_playwright_code",
          "startedAt": 1796844323563,
          "completedAt": 1796844324422
        },
        {
          "kind": "thinking",
          "id": "8ed1f7dc-ed0d-4efc-a52f-c8dede41bc0e",
          "value": "**Reviewing CSS and JavaScript changes**\n\nI’m noticing some CSS words are hidden (opacity 0) as soon as JavaScript starts, even before the observer kicks in. If the user prefers no motion changes, we can just skip the JavaScript. I might need to inspect the git diff and review the code. While we haven’t viewed all the updated CSS lines, we can refer to the final git diff and check the copy file. I'll ensure there are no untracked files we don’t need.\n\n**Reviewing code changes**\n\nI'm generating a final change list and checking all link files. First, I think a `git diff` check is necessary, but I wonder if I need to mention the missing node in the final description. Well, browser validation should be enough since the node is not required for this. Also, I realize `git diff --stat` might not capture untracked pages. Instead, I could possibly use PowerShell or Python to validate file links. There are so many options here!\n\n**Finalizing code checks**\n\nI'm thinking about running `git diff --check` along with the final status check. I could also use `Get-Content js/main.js` since I've already reviewed that patch and the initial code, so there's no need to reread it. I should test the about and projects pages with the same menu and footer, which is great! I also need to check the existing untracked `chat3` files but want to avoid including those. Finally, I'll run `git status`.",
          "reasoningTimingSource": "provider",
          "reasoningStartedAt": 1796844330072,
          "reasoningDurationMs": 3965
        },
        {
          "kind": "toolInvocationSerialized",
          "invocationMessage": {
            "value": "Running `git --no-pager diff --check; if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE };...`",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "isConfirmed": {
            "type": 1
          },
          "isComplete": true,
          "source": {
            "type": "internal",
            "label": "Built-In"
          },
          "toolSpecificData": {
            "kind": "terminal",
            "commandLine": {
              "original": "git --no-pager diff --check; if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }; git --no-pager status --short; git --no-pager diff --stat; Get-Item about.html, projects.html | Select-Object Name,Length"
            },
            "editable": false,
            "intention": "Run final diff and worktree checks",
            "language": "shellscript",
            "terminalToolSessionId": "{\"terminal\":\"agenthost-terminal://shell/5327a6bb-8a5d-4614-82eb-4bfab2b1537f/call_2416654b6acb4d579df507a498094a9d?%7B%22storage%22%3A%22ahp-session%3A%2F5327a6bb-8a5d-4614-82eb-4bfab2b1537f%22%2C%22session%22%3A%22ahp-session%3A%2F5327a6bb-8a5d-4614-82eb-4bfab2b1537f%22%2C%22chat%22%3A%22ahp-chat%3A%2F0d96e351-afad-4de1-9785-c2622fc9dea3%22%2C%22toolCallId%22%3A%22call_2416654b6acb4d579df507a498094a9d%22%7D\",\"session\":\"ahp-session:/5327a6bb-8a5d-4614-82eb-4bfab2b1537f\"}",
            "terminalCommandUri": {
              "$mid": 1,
              "path": "/5327a6bb-8a5d-4614-82eb-4bfab2b1537f/call_2416654b6acb4d579df507a498094a9d",
              "scheme": "agenthost-terminal",
              "authority": "shell",
              "query": "{\"storage\":\"ahp-session:/5327a6bb-8a5d-4614-82eb-4bfab2b1537f\",\"session\":\"ahp-session:/5327a6bb-8a5d-4614-82eb-4bfab2b1537f\",\"chat\":\"ahp-chat:/0d96e351-afad-4de1-9785-c2622fc9dea3\",\"toolCallId\":\"call_2416654b6acb4d579df507a498094a9d\"}"
            },
            "isPty": false,
            "terminalCommandOutput": {
              "text": " M css/style.css\r\n M index.html\r\n M js/main.js\r\n?? about.html\r\n?? chat3.md\r\n?? projects.html\r\n css/style.css | 223 ++++++++++++++++++++++++++++++++++++++++++++++++++++++----\r\n index.html    |  28 +++++++-\r\n js/main.js    |  74 +++++++++++++++++++\r\n 3 files changed, 307 insertions(+), 18 deletions(-)\r\n\r\nName          Length\r\n----          ------\r\nabout.html      2493\r\nprojects.html   2513\r\n\r\n\r\n"
            },
            "terminalCommandState": {
              "exitCode": 0
            }
          },
          "toolCallId": "call_2416654b6acb4d579df507a498094a9d",
          "toolId": "powershell",
          "summary": {
            "kind": "command"
          },
          "startedAt": 1796844334139,
          "completedAt": 1796844336612
        },
        {
          "kind": "thinking",
          "id": "0986a40c-9a35-4b69-b4ef-7f8e5b58c2a5",
          "value": "**Clarifying my approach**\n\nI need to make sure to finalize my thoughts concisely while mentioning all the necessary links. I'll test the browser results but want to avoid any overflow issues or repetitive triggers. I’ll leave existing files unmodified, like chat3.md, and ensure I mention them. It’s essential to gather absolute links for things like index, style, main, about, and projects. I might consider listing them, but I want to avoid calling any artifacts explicitly.",
          "reasoningTimingSource": "provider",
          "reasoningStartedAt": 1796844337956,
          "reasoningDurationMs": 1061,
          "generatedTitle": "Clarifying my approach"
        },
        {
          "value": "Redesigned the home page with a 280px circular profile photo, responsive hero, scroll-triggered one-time burst, staggered word reveal, and About/Projects cards. Added placeholder [about.html](/C:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/about.html) and [projects.html](/C:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/projects.html), preserving the navigation and GitHub footer on all pages.\n\nVerified in the browser: animations trigger once, the mobile menu works, layouts have no horizontal overflow, and reduced-motion mode keeps content visible without animation. `git diff --check` passes. The unrelated untracked `chat3.md` was left untouched.\n\nChanged [index.html](/C:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/index.html), [style.css](/C:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/css/style.css), and [main.js](/C:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/js/main.js).",
          "isTrusted": false,
          "supportThemeIcons": false,
          "supportHtml": false
        }
      ],
      "agent": {
        "id": "agent-host-copilotcli",
        "name": "agent-host-copilotcli",
        "fullName": "Copilot",
        "description": "Copilot SDK agent running in the local agent host process",
        "extensionId": {
          "value": "vscode.agent-host",
          "_lower": "vscode.agent-host"
        },
        "extensionPublisherId": "vscode",
        "extensionDisplayName": "Agent Host",
        "isDefault": false,
        "isDynamic": true,
        "isCore": true,
        "metadata": {
          "themeIcon": {
            "id": "copilot"
          }
        },
        "slashCommands": [],
        "locations": [
          "panel"
        ],
        "modes": [
          "agent",
          "ask"
        ],
        "disambiguation": []
      },
      "timestamp": 1796844181611,
      "modelId": "agent-host-copilotcli:auto",
      "modelConfiguration": {
        "tier": "balance",
        "vscode.modelConfiguration.tier.source": "default"
      },
      "modeInfo": {
        "kind": "agent",
        "isBuiltin": true,
        "telemetryModeId": "agent",
        "telemetryModeName": "agent",
        "permissionLevel": "default"
      },
      "responseId": "response_bda4ac69-ae64-4a6b-acb1-76dac855ae9e",
      "result": {
        "timings": {
          "firstProgress": 7213,
          "totalElapsed": 159230
        },
        "details": "Copilot Fusion (gpt-6-luna) • 1.8 credits"
      },
      "responseMarkdownInfo": [],
      "followups": [],
      "modelState": {
        "value": 1,
        "completedAt": 1796844341065
      },
      "contentReferences": [],
      "codeCitations": [],
      "responseTimestamp": 1796844181611,
      "timeSpentWaiting": 3734,
      "promptTokens": 67454,
      "completionTokens": 15592,
      "lastCallCompletionTokens": 324,
      "latestModelCall": {
        "duration": 3124,
        "outputTokens": 324
      },
      "copilotCredits": 1.796724,
      "modelTotals": [
        {
          "model": "gpt-6-luna",
          "inputTokens": 761496,
          "cachedTokens": 739259,
          "outputTokens": 15592
        }
      ],
      "sessionCopilotCredits": 4.0858925,
      "sessionCopilotCreditsStatus": "complete",
      "elapsedMs": 155720
    },
    {
      "requestId": "request_772e4329-a006-48ec-9cd6-183f975f6150",
      "message": {
        "parts": [
          {
            "range": {
              "start": 0,
              "endExclusive": 1337
            },
            "editorRange": {
              "startLineNumber": 1,
              "startColumn": 1,
              "endLineNumber": 17,
              "endColumn": 88
            },
            "text": "Build the About page (about.html) as an archery mini-game using only HTML, CSS and JavaScript (no libraries). Keep the same navigation bar and footer as the other pages. Put styles in css/ and the game logic in a new js/archery.js.\r\n\r\nGame design:\r\n- Show a large target board (SVG or CSS circles) and a bow or arrow at the bottom of the screen.\r\n- There are exactly 4 arrows. Show an \"Arrows left: 4\" counter.\r\n- The user clicks a \"Shoot\" button (or clicks/taps the target). Each shot animates an arrow flying from the bottom to the target and sticking at a different spot each time (so 4 arrows end up in 4 different places on the board).\r\n- After each arrow lands, a card appears next to the target with one fact about me, with a small fade-in animation. The first arrow shows fact 1, the second shows fact 2, and so on. Previous cards stay visible, so after 4 shots all 4 facts are shown.\r\n- After all 4 arrows are used, show a message like \"All 4 arrows landed!\" and a \"Play again\" button that resets the game.\r\n- Make it responsive (works on phone and desktop) and respect prefers-reduced-motion.\r\n\r\nUse these placeholder facts for now, I will replace them with my own text later:\r\n1) \"[Fact 1]\"\r\n2) \"[Fact 2]\"\r\n3) \"[Fact 3]\"\r\n4) \"[Fact 4]\"\r\n\r\nKeep the facts in a simple array at the top of js/archery.js so I can edit them easily.",
            "kind": "text"
          }
        ],
        "text": "Build the About page (about.html) as an archery mini-game using only HTML, CSS and JavaScript (no libraries). Keep the same navigation bar and footer as the other pages. Put styles in css/ and the game logic in a new js/archery.js.\r\n\r\nGame design:\r\n- Show a large target board (SVG or CSS circles) and a bow or arrow at the bottom of the screen.\r\n- There are exactly 4 arrows. Show an \"Arrows left: 4\" counter.\r\n- The user clicks a \"Shoot\" button (or clicks/taps the target). Each shot animates an arrow flying from the bottom to the target and sticking at a different spot each time (so 4 arrows end up in 4 different places on the board).\r\n- After each arrow lands, a card appears next to the target with one fact about me, with a small fade-in animation. The first arrow shows fact 1, the second shows fact 2, and so on. Previous cards stay visible, so after 4 shots all 4 facts are shown.\r\n- After all 4 arrows are used, show a message like \"All 4 arrows landed!\" and a \"Play again\" button that resets the game.\r\n- Make it responsive (works on phone and desktop) and respect prefers-reduced-motion.\r\n\r\nUse these placeholder facts for now, I will replace them with my own text later:\r\n1) \"[Fact 1]\"\r\n2) \"[Fact 2]\"\r\n3) \"[Fact 3]\"\r\n4) \"[Fact 4]\"\r\n\r\nKeep the facts in a simple array at the top of js/archery.js so I can edit them easily."
      },
      "variableData": {
        "variables": [
          {
            "value": "The following browser pages are currently shared with you and can be interacted with using the browser tools:\n- [7546704c-80b0-4ab7-a116-c76ded9b101a] About | Duyghu Asgarzade (file:///C:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/about.html) (active)",
            "name": "Browser Pages",
            "id": "Browser Pages",
            "kind": "workspace"
          }
        ]
      },
      "response": [
        {
          "value": "I’ll add the game to the existing About page, reuse its navigation/footer, and keep the four editable facts in `js/archery.js`. I’ll first check the current files and worktree so I preserve the existing home-page changes.",
          "isTrusted": false,
          "supportThemeIcons": false,
          "supportHtml": false
        },
        {
          "kind": "toolInvocationSerialized",
          "invocationMessage": {
            "value": "Read [](file:///c%3A/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/about.html)",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "pastTenseMessage": {
            "value": "Read [](file:///c%3A/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/about.html)",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "isConfirmed": {
            "type": 1
          },
          "isComplete": true,
          "source": {
            "type": "internal",
            "label": "Built-In"
          },
          "resultDetails": {
            "input": "{\n  \"path\": \"C:\\\\Users\\\\duygu\\\\OneDrive\\\\Dokumente\\\\duyghuasgarzade.github.io\\\\about.html\"\n}",
            "inputLanguage": "json",
            "output": [
              {
                "type": "embed",
                "value": "\ndiff --git a/C:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/about.html b/C:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/about.html\nindex 0000000..0000000 100644\n--- a/C:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/about.html\n+++ b/C:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/about.html\n@@ -1,51 +1,51 @@\n <!DOCTYPE html>\n <html lang=\"en\">\n <head>\n   <meta charset=\"UTF-8\">\n   <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n   <meta name=\"description\" content=\"About Duyghu Asgarzade.\">\n   <title>About | Duyghu Asgarzade</title>\n   <link rel=\"stylesheet\" href=\"css/style.css\">\n   <script src=\"js/main.js\" defer></script>\n </head>\n <body>\n   <a class=\"skip-link\" href=\"#main\">Skip to main content</a>\n \n   <header class=\"site-header\">\n     <nav class=\"navigation container\" aria-label=\"Main navigation\">\n       <a class=\"brand\" href=\"index.html\" aria-label=\"Duyghu Asgarzade — home\">DA<span>.</span></a>\n       <button class=\"menu-toggle\" type=\"button\" aria-expanded=\"false\" aria-controls=\"primary-menu\">\n         <span class=\"menu-toggle-label\">Open menu</span>\n         <span class=\"menu-toggle-icon\" aria-hidden=\"true\"></span>\n       </button>\n       <ul class=\"nav-links\" id=\"primary-menu\">\n         <li><a href=\"index.html\">Home</a></li>\n         <li><a href=\"about.html\" aria-current=\"page\">About</a></li>\n         <li><a href=\"projects.html\">Projects</a></li>\n       </ul>\n     </nav>\n   </header>\n \n   <main id=\"main\" class=\"placeholder-page container\">\n     <div>\n       <h1>About</h1>\n       <p>This page is a placeholder. More about me coming soon.</p>\n     </div>\n   </main>\n \n   <footer class=\"site-footer\">\n     <div class=\"footer-content container\">\n       <p>© <span id=\"current-year\">2026</span> Duyghu Asgarzade <span class=\"footer-separator\">·</span> SITE 1101</p>\n       <a class=\"github-link\" href=\"https://github.com/duyghuasgarzade.github.io\" target=\"_blank\" rel=\"noopener noreferrer\">\n         <svg class=\"github-icon\" viewBox=\"0 0 24 24\" role=\"img\" aria-labelledby=\"github-title\">\n           <title id=\"github-title\">GitHub</title>\n           <path fill=\"currentColor\" d=\"M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.08c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.24-1.62-1.24-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 1.7 2.62 1.21 3.26.92.1-.72.39-1.21.71-1.49-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.11-1.45 3.04-1.15 3.04-1.15.61 1.54.23 2.68.12 2.96.71.78 1.14 1.78 1.14 3.01 0 4.29-2.61 5.23-5.1 5.5.4.35.76 1.03.76 2.08v3.05c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z\"/>\n         </svg>\n         <span>GitHub</span>\n         <span class=\"external-arrow\" aria-hidden=\"true\">↗</span>\n       </a>\n     </div>\n   </footer>\n </body>\n </html>\n \n",
                "isText": true,
                "mimeType": "text/plain"
              }
            ],
            "isError": false
          },
          "toolCallId": "call_84032c7d82724fa0826362e581bbaa14",
          "toolId": "view",
          "summary": {
            "kind": "read",
            "resources": [
              {
                "uri": {
                  "$mid": 1,
                  "path": "/C:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/about.html",
                  "scheme": "file"
                }
              }
            ]
          },
          "startedAt": 1796844584655,
          "completedAt": 1796844585422
        },
        {
          "kind": "toolInvocationSerialized",
          "invocationMessage": {
            "value": "Read [](file:///c%3A/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/css/style.css)",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "pastTenseMessage": {
            "value": "Read [](file:///c%3A/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/css/style.css)",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "isConfirmed": {
            "type": 1
          },
          "isComplete": true,
          "source": {
            "type": "internal",
            "label": "Built-In"
          },
          "resultDetails": {
            "input": "{\n  \"path\": \"C:\\\\Users\\\\duygu\\\\OneDrive\\\\Dokumente\\\\duyghuasgarzade.github.io\\\\css\\\\style.css\"\n}",
            "inputLanguage": "json",
            "output": [
              {
                "type": "embed",
                "value": "\ndiff --git a/C:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/css/style.css b/C:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/css/style.css\nindex 0000000..0000000 100644\n--- a/C:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/css/style.css\n+++ b/C:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/css/style.css\n@@ -1,510 +1,510 @@\n @import url(\"https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap\");\n \n :root {\n   color-scheme: light;\n   --ink: #17241f;\n   --muted: #64716b;\n   --accent: #c9f36a;\n   --accent-dark: #9ac53e;\n   --paper: #f7f8f3;\n   --line: #e4e9df;\n   font-family: \"DM Sans\", sans-serif;\n   font-synthesis: none;\n   text-rendering: optimizeLegibility;\n }\n \n * {\n   box-sizing: border-box;\n }\n \n html {\n   scroll-behavior: smooth;\n }\n \n body {\n   min-width: 320px;\n   min-height: 100vh;\n   margin: 0;\n   display: flex;\n   flex-direction: column;\n   color: var(--ink);\n   background: var(--paper);\n }\n \n a {\n   color: inherit;\n   text-decoration: none;\n }\n \n .container {\n   width: min(1120px, calc(100% - 48px));\n   margin-inline: auto;\n }\n \n .skip-link {\n   position: absolute;\n   z-index: 5;\n   top: 12px;\n   left: 12px;\n   padding: 10px 14px;\n   transform: translateY(-160%);\n   border-radius: 6px;\n   color: var(--ink);\n   background: var(--accent);\n }\n \n .skip-link:focus {\n   transform: translateY(0);\n }\n \n .site-header {\n   border-bottom: 1px solid var(--line);\n }\n \n .navigation {\n   min-height: 82px;\n   display: flex;\n   align-items: center;\n   justify-content: space-between;\n }\n \n .brand {\n   font-family: \"Manrope\", sans-serif;\n   font-size: 1.55rem;\n   font-weight: 800;\n   letter-spacing: -0.08em;\n }\n \n .brand span {\n   color: var(--accent-dark);\n }\n \n .nav-links {\n   display: flex;\n   align-items: center;\n   gap: 38px;\n   margin: 0;\n   padding: 0;\n   list-style: none;\n }\n \n .nav-links a {\n   color: var(--muted);\n   font-size: 0.9rem;\n   transition: color 160ms ease;\n }\n \n .nav-links a:hover,\n .nav-links a[aria-current=\"page\"] {\n   color: var(--ink);\n }\n \n .nav-links a[aria-current=\"page\"] {\n   font-weight: 700;\n }\n \n .menu-toggle {\n   display: none;\n }\n \n main {\n   flex: 1;\n }\n \n .hero {\n   min-height: 560px;\n   display: grid;\n   grid-template-columns: minmax(0, 1fr) 280px;\n   align-items: center;\n   gap: 64px;\n   padding-block: 70px;\n }\n \n .hero-content {\n   max-width: 700px;\n }\n \n h1 {\n   max-width: 700px;\n   margin: 0 0 18px;\n   font-family: \"Manrope\", sans-serif;\n   font-size: clamp(2.8rem, 6vw, 5rem);\n   font-weight: 700;\n   letter-spacing: -0.075em;\n   line-height: 1.08;\n }\n \n .hero-description {\n   max-width: 500px;\n   margin: 0;\n   color: var(--muted);\n   font-size: clamp(1.05rem, 2vw, 1.3rem);\n   line-height: 1.7;\n }\n \n .hero-photo {\n   width: 280px;\n   height: 280px;\n   justify-self: end;\n   border-radius: 50%;\n   object-fit: cover;\n   object-position: center 40%;\n }\n \n .welcome-section {\n   padding-block: 104px 112px;\n   border-top: 1px solid var(--line);\n }\n \n .welcome-heading {\n   position: relative;\n   display: grid;\n   place-items: center;\n   margin-inline: auto;\n   text-align: center;\n }\n \n .welcome-title {\n   max-width: 900px;\n   margin: 0;\n   font-family: \"Manrope\", sans-serif;\n   font-size: clamp(2.25rem, 6vw, 4.5rem);\n   font-weight: 700;\n   letter-spacing: -0.07em;\n   line-height: 1.12;\n }\n \n .welcome-title.is-armed {\n   opacity: 0;\n   transform: scale(0.45);\n }\n \n .welcome-title.is-animated {\n   animation: welcome-pop 650ms cubic-bezier(0.2, 0.85, 0.25, 1.2) both;\n }\n \n .fireworks {\n   position: absolute;\n   inset: 0;\n   overflow: visible;\n   pointer-events: none;\n }\n \n .firework-particle {\n   position: absolute;\n   top: 50%;\n   left: 50%;\n   width: 7px;\n   height: 7px;\n   border-radius: 50%;\n   animation: firework-burst 900ms cubic-bezier(0.12, 0.8, 0.25, 1) both;\n }\n \n .welcome-description {\n   max-width: 760px;\n   margin: 44px auto 56px;\n   color: var(--muted);\n   font-size: clamp(1.1rem, 2.4vw, 1.5rem);\n   line-height: 1.8;\n   text-align: center;\n }\n \n .reveal-word {\n   display: inline-block;\n   opacity: 0;\n   transform: translateY(12px);\n }\n \n .welcome-description.is-revealed .reveal-word {\n   animation: word-reveal 450ms ease-out both;\n }\n \n .feature-cards {\n   display: grid;\n   grid-template-columns: repeat(2, minmax(0, 1fr));\n   gap: 24px;\n }\n \n .feature-card {\n   min-height: 168px;\n   display: flex;\n   align-items: center;\n   justify-content: space-between;\n   gap: 24px;\n   padding: 32px;\n   border: 1px solid var(--line);\n   border-radius: 12px;\n   background: #fff;\n   transition: border-color 160ms ease, transform 160ms ease, box-shadow 160ms ease;\n }\n \n .feature-card:hover {\n   transform: translateY(-4px);\n   border-color: var(--accent-dark);\n   box-shadow: 0 14px 32px rgba(23, 36, 31, 0.08);\n }\n \n .feature-card:focus-visible {\n   outline: 3px solid var(--accent-dark);\n   outline-offset: 3px;\n }\n \n .feature-card-title {\n   font-family: \"Manrope\", sans-serif;\n   font-size: clamp(1.8rem, 4vw, 2.8rem);\n   font-weight: 700;\n   letter-spacing: -0.06em;\n }\n \n .feature-card-arrow {\n   color: var(--accent-dark);\n   font-size: 1.8rem;\n }\n \n @keyframes welcome-pop {\n   0% {\n     opacity: 0;\n     transform: scale(0.45);\n   }\n \n   65% {\n     opacity: 1;\n     transform: scale(1.08);\n   }\n \n   100% {\n     opacity: 1;\n     transform: scale(1);\n   }\n }\n \n @keyframes firework-burst {\n   0% {\n     opacity: 1;\n     transform: translate(-50%, -50%) rotate(var(--angle)) translateX(0) scale(0.5);\n   }\n \n   100% {\n     opacity: 0;\n     transform: translate(-50%, -50%) rotate(var(--angle)) translateX(var(--distance)) scale(1);\n   }\n }\n \n @keyframes word-reveal {\n   to {\n     opacity: 1;\n     transform: translateY(0);\n   }\n }\n \n .site-footer {\n   border-top: 1px solid var(--line);\n }\n \n .footer-content {\n   min-height: 78px;\n   display: flex;\n   align-items: center;\n   justify-content: space-between;\n   gap: 20px;\n }\n \n .footer-content p {\n   margin: 0;\n   color: var(--muted);\n   font-size: 0.8rem;\n }\n \n .footer-separator {\n   padding-inline: 5px;\n   color: var(--accent-dark);\n }\n \n .github-link {\n   display: inline-flex;\n   align-items: center;\n   gap: 9px;\n   font-size: 0.84rem;\n   font-weight: 700;\n }\n \n .github-icon {\n   width: 20px;\n   height: 20px;\n }\n \n .external-arrow {\n   color: var(--muted);\n }\n \n .placeholder-page {\n   min-height: 560px;\n   display: grid;\n   align-content: center;\n   padding-block: 70px;\n }\n \n .placeholder-page p {\n   max-width: 600px;\n   margin: 0;\n   color: var(--muted);\n   font-size: 1.1rem;\n   line-height: 1.7;\n }\n \n @media (max-width: 760px) {\n   .container {\n     width: min(100% - 36px, 560px);\n   }\n \n   .navigation {\n     min-height: 72px;\n   }\n \n   .menu-toggle {\n     width: 42px;\n     height: 42px;\n     display: grid;\n     place-items: center;\n     border: 1px solid var(--line);\n     border-radius: 4px;\n     color: var(--ink);\n     background: transparent;\n     cursor: pointer;\n   }\n \n   .menu-toggle-label {\n     position: absolute;\n     width: 1px;\n     height: 1px;\n     overflow: hidden;\n     clip: rect(0, 0, 0, 0);\n     white-space: nowrap;\n     clip-path: inset(50%);\n   }\n \n   .menu-toggle-icon,\n   .menu-toggle-icon::before,\n   .menu-toggle-icon::after {\n     width: 17px;\n     height: 2px;\n     display: block;\n     background: currentColor;\n   }\n \n   .menu-toggle-icon {\n     position: relative;\n   }\n \n   .menu-toggle-icon::before,\n   .menu-toggle-icon::after {\n     position: absolute;\n     left: 0;\n     content: \"\";\n   }\n \n   .menu-toggle-icon::before {\n     top: -6px;\n   }\n \n   .menu-toggle-icon::after {\n     top: 6px;\n   }\n \n   .nav-links {\n     position: absolute;\n     z-index: 3;\n     top: 71px;\n     right: 0;\n     left: 0;\n     display: none;\n     gap: 0;\n     padding: 8px 18px 16px;\n     border-bottom: 1px solid var(--line);\n     background: var(--paper);\n   }\n \n   .nav-links.is-open {\n     display: block;\n   }\n \n   .nav-links li a {\n     display: block;\n     padding: 12px 0;\n   }\n \n   .hero {\n     min-height: 0;\n     grid-template-columns: 1fr;\n     justify-items: center;\n     gap: 32px;\n     padding-block: 64px 56px;\n   }\n \n   .hero-content {\n     width: 100%;\n     text-align: center;\n   }\n \n   .hero-photo {\n     width: min(280px, 78vw);\n     height: min(280px, 78vw);\n     justify-self: center;\n   }\n \n   .welcome-section {\n     padding-block: 76px 84px;\n   }\n \n   .placeholder-page {\n     min-height: 440px;\n   }\n }\n \n @media (max-width: 560px) {\n   .feature-cards {\n     grid-template-columns: 1fr;\n     gap: 16px;\n   }\n \n   .feature-card {\n     min-height: 128px;\n   }\n }\n \n @media (max-width: 420px) {\n   .footer-content {\n     min-height: 86px;\n     align-items: flex-start;\n     justify-content: center;\n     flex-direction: column;\n     gap: 10px;\n   }\n }\n \n @media (prefers-reduced-motion: reduce) {\n   *,\n   *::before,\n   *::after {\n     scroll-behavior: auto !important;\n     transition-duration: 0.01ms !important;\n     animation-duration: 0.01ms !important;\n     animation-iteration-count: 1 !important;\n   }\n \n   .welcome-title.is-armed {\n     opacity: 1;\n     transform: none;\n   }\n \n   .welcome-title.is-animated,\n   .welcome-description.is-revealed .reveal-word {\n     animation: none;\n   }\n \n   .reveal-word {\n     opacity: 1;\n     transform: none;\n   }\n }\n \n",
                "isText": true,
                "mimeType": "text/plain"
              }
            ],
            "isError": false
          },
          "toolCallId": "call_4822ca8b66a94e7b89f28c7fb35f6b2c",
          "toolId": "view",
          "summary": {
            "kind": "read",
            "resources": [
              {
                "uri": {
                  "$mid": 1,
                  "path": "/C:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/css/style.css",
                  "scheme": "file"
                }
              }
            ]
          },
          "startedAt": 1796844584823,
          "completedAt": 1796844585461
        },
        {
          "kind": "toolInvocationSerialized",
          "invocationMessage": {
            "value": "Read [](file:///c%3A/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/js/main.js)",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "pastTenseMessage": {
            "value": "Read [](file:///c%3A/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/js/main.js)",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "isConfirmed": {
            "type": 1
          },
          "isComplete": true,
          "source": {
            "type": "internal",
            "label": "Built-In"
          },
          "resultDetails": {
            "input": "{\n  \"path\": \"C:\\\\Users\\\\duygu\\\\OneDrive\\\\Dokumente\\\\duyghuasgarzade.github.io\\\\js\\\\main.js\"\n}",
            "inputLanguage": "json",
            "output": [
              {
                "type": "embed",
                "value": "\ndiff --git a/C:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/js/main.js b/C:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/js/main.js\nindex 0000000..0000000 100644\n--- a/C:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/js/main.js\n+++ b/C:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/js/main.js\n@@ -1,93 +1,93 @@\n const menuToggle = document.querySelector(\".menu-toggle\");\n const primaryMenu = document.querySelector(\"#primary-menu\");\n const currentYear = document.querySelector(\"#current-year\");\n const welcomeTitle = document.querySelector(\".welcome-title\");\n const fireworks = document.querySelector(\".fireworks\");\n const welcomeDescription = document.querySelector(\"[data-word-reveal]\");\n const prefersReducedMotion = window.matchMedia(\"(prefers-reduced-motion: reduce)\").matches;\n \n if (menuToggle && primaryMenu) {\n   menuToggle.addEventListener(\"click\", () => {\n     const isExpanded = menuToggle.getAttribute(\"aria-expanded\") === \"true\";\n     menuToggle.setAttribute(\"aria-expanded\", String(!isExpanded));\n     menuToggle.querySelector(\".menu-toggle-label\").textContent = isExpanded\n       ? \"Open menu\"\n       : \"Close menu\";\n     primaryMenu.classList.toggle(\"is-open\", !isExpanded);\n   });\n }\n \n if (currentYear) {\n   currentYear.textContent = String(new Date().getFullYear());\n }\n \n if (\n   !prefersReducedMotion\n   && \"IntersectionObserver\" in window\n   && welcomeTitle\n   && fireworks\n   && welcomeDescription\n ) {\n   const words = welcomeDescription.textContent.trim().split(/\\s+/);\n   const wordFragment = document.createDocumentFragment();\n \n   words.forEach((word, index) => {\n     const wordElement = document.createElement(\"span\");\n     wordElement.className = \"reveal-word\";\n     wordElement.textContent = word;\n     wordElement.style.animationDelay = `${index * 55}ms`;\n     wordFragment.append(wordElement);\n \n     if (index < words.length - 1) {\n       wordFragment.append(\" \");\n     }\n   });\n \n   welcomeDescription.textContent = \"\";\n   welcomeDescription.append(wordFragment);\n   welcomeTitle.classList.add(\"is-armed\");\n \n   const titleObserver = new IntersectionObserver((entries, observer) => {\n     if (!entries[0].isIntersecting) {\n       return;\n     }\n \n     welcomeTitle.classList.add(\"is-animated\");\n \n     const colors = [\"#c9f36a\", \"#f28a62\", \"#7bb7e5\", \"#c58ae8\", \"#f2cb57\"];\n     const particleCount = 24;\n     const angleOffset = Math.random() * 15;\n \n     for (let index = 0; index < particleCount; index += 1) {\n       const particle = document.createElement(\"span\");\n       const angle = angleOffset + (360 / particleCount) * index + (Math.random() * 12 - 6);\n       const distance = 70 + Math.random() * 85;\n       const size = 4 + Math.random() * 4;\n \n       particle.className = \"firework-particle\";\n       particle.style.setProperty(\"--angle\", `${angle}deg`);\n       particle.style.setProperty(\"--distance\", `${distance}px`);\n       particle.style.width = `${size}px`;\n       particle.style.height = `${size}px`;\n       particle.style.backgroundColor = colors[index % colors.length];\n       particle.style.animationDelay = `${Math.random() * 100}ms`;\n       particle.addEventListener(\"animationend\", () => particle.remove(), { once: true });\n       fireworks.append(particle);\n     }\n \n     observer.unobserve(welcomeTitle);\n   }, { threshold: 0.35 });\n \n   const descriptionObserver = new IntersectionObserver((entries, observer) => {\n     if (!entries[0].isIntersecting) {\n       return;\n     }\n \n     welcomeDescription.classList.add(\"is-revealed\");\n     observer.unobserve(welcomeDescription);\n   }, { threshold: 0.4 });\n \n   titleObserver.observe(welcomeTitle);\n   descriptionObserver.observe(welcomeDescription);\n }\n \n",
                "isText": true,
                "mimeType": "text/plain"
              }
            ],
            "isError": false
          },
          "toolCallId": "call_1c54fdcf96df42abaf794bb7cd67f9c8",
          "toolId": "view",
          "summary": {
            "kind": "read",
            "resources": [
              {
                "uri": {
                  "$mid": 1,
                  "path": "/C:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/js/main.js",
                  "scheme": "file"
                }
              }
            ]
          },
          "startedAt": 1796844584839,
          "completedAt": 1796844585480
        },
        {
          "kind": "toolInvocationSerialized",
          "invocationMessage": {
            "value": "Running `git --no-pager status --short; Get-ChildItem js | Select-Object Name,Length`",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "isConfirmed": {
            "type": 1
          },
          "isComplete": true,
          "source": {
            "type": "internal",
            "label": "Built-In"
          },
          "toolSpecificData": {
            "kind": "terminal",
            "commandLine": {
              "original": "git --no-pager status --short; Get-ChildItem js | Select-Object Name,Length"
            },
            "editable": false,
            "intention": "Check current changes and JavaScript files",
            "language": "shellscript",
            "terminalToolSessionId": "{\"terminal\":\"agenthost-terminal://shell/5327a6bb-8a5d-4614-82eb-4bfab2b1537f/call_7bb64799f2cd433bba74edce9236f132?%7B%22storage%22%3A%22ahp-session%3A%2F5327a6bb-8a5d-4614-82eb-4bfab2b1537f%22%2C%22session%22%3A%22ahp-session%3A%2F5327a6bb-8a5d-4614-82eb-4bfab2b1537f%22%2C%22chat%22%3A%22ahp-chat%3A%2F0d96e351-afad-4de1-9785-c2622fc9dea3%22%2C%22toolCallId%22%3A%22call_7bb64799f2cd433bba74edce9236f132%22%7D\",\"session\":\"ahp-session:/5327a6bb-8a5d-4614-82eb-4bfab2b1537f\"}",
            "terminalCommandUri": {
              "$mid": 1,
              "path": "/5327a6bb-8a5d-4614-82eb-4bfab2b1537f/call_7bb64799f2cd433bba74edce9236f132",
              "scheme": "agenthost-terminal",
              "authority": "shell",
              "query": "{\"storage\":\"ahp-session:/5327a6bb-8a5d-4614-82eb-4bfab2b1537f\",\"session\":\"ahp-session:/5327a6bb-8a5d-4614-82eb-4bfab2b1537f\",\"chat\":\"ahp-chat:/0d96e351-afad-4de1-9785-c2622fc9dea3\",\"toolCallId\":\"call_7bb64799f2cd433bba74edce9236f132\"}"
            },
            "isPty": false,
            "terminalCommandOutput": {
              "text": "\r\nName    Length\r\n----    ------\r\nmain.js   3355\r\n\r\n\r\n"
            },
            "terminalCommandState": {
              "exitCode": 0
            }
          },
          "toolCallId": "call_7bb64799f2cd433bba74edce9236f132",
          "toolId": "powershell",
          "summary": {
            "kind": "command"
          },
          "startedAt": 1796844584912,
          "completedAt": 1796844587286
        },
        {
          "kind": "toolInvocationSerialized",
          "invocationMessage": {
            "value": "Read [](file:///c%3A/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io)",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "pastTenseMessage": {
            "value": "Search for `placeholder-page|archery|site-footer|prefers-reduced-motion`",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "isConfirmed": {
            "type": 1
          },
          "isComplete": true,
          "source": {
            "type": "internal",
            "label": "Built-In"
          },
          "toolSpecificData": {
            "kind": "search"
          },
          "toolCallId": "call_375e96d4171e476eba32af056eff587a",
          "toolId": "rg",
          "summary": {
            "kind": "search",
            "queries": [
              "placeholder-page|archery|site-footer|prefers-reduced-motion"
            ],
            "searchKind": "text"
          },
          "startedAt": 1796844584925,
          "completedAt": 1796844585622
        },
        {
          "kind": "thinking",
          "id": "137d99b2-6560-413a-8e7f-c09e33a97128",
          "value": "**Planning game layout**\n\nI'm considering the initial CSS setup which includes styles for headings, but I need to think about specific styles for the game. I want to change the placeholder class to better fit the game layout, including target and fact cards alongside each other. \n\nThe target board could be created using SVG or CSS circles. To make it accessible, maybe I can use a `div` role. Both clicking the \"Shoot\" button and tapping the target should work, so I need to implement that interactivity. I'll also ensure that there are four shots in total.\n\n**Designing game structure**\n\nI’m working on the game's core layout, which includes a `<div>` for the archery game, with a specific structure for the target board that has buttons and spans for the rings and bullseye. I need to decide whether to use an SVG or CSS for the bow representation at the bottom of the screen.\n\nI’m thinking about a simple SVG bow design that’s inline, possibly with geometric shapes. The bow should be visually appealing and situated near the shoot button. Each arrow will travel from the bottom to the target, with an animation that launches the arrow when clicked.\n\n**Creating arrow element**\n\nI need to design the arrow element using CSS to give it a line shape with a feather detail. Each arrow should stick to a specific spot when shot, and I want to ensure the arrow is positioned at the correct angle. \n\nIt’s important to set the direction from the bottom-left corner. I’ll have to experiment with rotation to get the angles right for a more realistic shooting motion. This should help enhance the gameplay experience!\n\n**Clarifying target arrow coordinates**\n\nI’m trying to figure out if the target arrow coordinates are landing relative to the board button. Hm, I wonder if the range for this includes the bow at the bottom? It seems like a straightforward question but I need to be clear about how positioning works in relation to that button and the bow. Understanding this will help ensure that my calculations are accurate and it makes sense in the context.\n\n**Considering CSS arrow direction**\n\nI'm thinking about a CSS arrow element where the head points upward. When the angle is set to 0, the head is indeed pointing up. It seems like the CSS rotation affects this directional vector. So, I want to consider how changing the angle might adjust where the arrow points. It could be interesting to explore different angles and their corresponding effects on the arrow's appearance!\n\n**Calculating arrow rotation**\n\nI’m calculating the angle for an arrow using the `atan2` function based on the start and end coordinates. The arrow needs to aim at the target, with the top pointing there while being vertically oriented. I have to set the angle for the arrow to achieve this direction—it's important that the calculations transition correctly, especially while animating the arrow's movement on-screen. I also need to track the shot state and handle button interactions properly, including enabling and disabling them based on shot capacity.\n\n**Managing game interactions**\n\nI’m setting up a hidden display using CSS to manage game elements when the user reaches the \"play again\" feature. Once the game is complete, I’ll set the hidden attribute to false and display a completion message. Each time an arrow is launched, I’ll decrement the counter, updating the user on the arrow’s flight status. It's also important to handle reduced motion settings for smoother animations. I'll ensure the completion also triggers an appropriate user feedback update when the arrow lands.\n\n**Updating game accessibility**\n\nI'm adjusting the game to ensure it has better accessibility. I’ll add `aria-describedby=\"game-status\"` to the target, which is a button with the role of \"target-board.\" The instructions will read \"Click target or Shoot,\" making it clear. Also, I’m considering using an h1 heading for the game header with \"About\" to properly structure the page. It seems like a simple update, but ensuring clarity and accessibility is essential for user experience!",
          "reasoningTimingSource": "provider",
          "reasoningStartedAt": 1796844590802,
          "reasoningDurationMs": 36819
        },
        {
          "kind": "toolInvocationSerialized",
          "presentation": "hidden",
          "invocationMessage": {
            "value": "Edit [](file:///c%3A/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/about.html)",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "pastTenseMessage": {
            "value": "Edit [](file:///c%3A/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/about.html)",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "isConfirmed": {
            "type": 1
          },
          "isComplete": true,
          "source": {
            "type": "internal",
            "label": "Built-In"
          },
          "toolCallId": "custom_call_1fb0cbefd5fa429082821134b1cf5a75",
          "toolId": "apply_patch",
          "summary": {
            "kind": "edit",
            "resources": [
              {
                "uri": {
                  "$mid": 1,
                  "external": "file:///c%3A/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/about.html",
                  "path": "/c:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/about.html",
                  "scheme": "file"
                }
              }
            ]
          },
          "startedAt": 1796844627659,
          "completedAt": 1796844632938
        },
        {
          "kind": "externalEdit",
          "uri": {
            "$mid": 1,
            "fsPath": "c:\\Users\\duygu\\OneDrive\\Dokumente\\duyghuasgarzade.github.io\\about.html",
            "_sep": 1,
            "external": "file:///c%3A/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/about.html",
            "path": "/c:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/about.html",
            "scheme": "file"
          },
          "editKind": "edit",
          "beforeContentUri": {
            "$mid": 1,
            "path": "/c:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/about.html",
            "scheme": "vscode-agent-host",
            "authority": "local",
            "query": "_ah=eyJzY2hlbWUiOiJzZXNzaW9uLWRiIiwicXVlcnkiOiJ7XCJzZXNzaW9uVXJpXCI6XCJhaHAtc2Vzc2lvbjovNTMyN2E2YmItOGE1ZC00NjE0LTgyZWItNGJmYWIyYjE1MzdmXCIsXCJ0b29sQ2FsbElkXCI6XCJjdXN0b21fY2FsbF8xZmIwY2JlZmQ1ZmE0MjkwODI4MjExMzRiMWNmNWE3NVwiLFwiZmlsZVBhdGhcIjpcImM6XFxcXFVzZXJzXFxcXGR1eWd1XFxcXE9uZURyaXZlXFxcXERva3VtZW50ZVxcXFxkdXlnaHVhc2dhcnphZGUuZ2l0aHViLmlvXFxcXGFib3V0Lmh0bWxcIixcInBhcnRcIjpcImJlZm9yZVwifSIsImNvbnRlbnRSZWYiOnRydWUsImZpbGVVcmkiOiJmaWxlOi8vL2MlM0EvVXNlcnMvZHV5Z3UvT25lRHJpdmUvRG9rdW1lbnRlL2R1eWdodWFzZ2FyemFkZS5naXRodWIuaW8vYWJvdXQuaHRtbCJ9"
          },
          "afterContentUri": {
            "$mid": 1,
            "path": "/c:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/about.html",
            "scheme": "vscode-agent-host",
            "authority": "local",
            "query": "_ah=eyJzY2hlbWUiOiJzZXNzaW9uLWRiIiwicXVlcnkiOiJ7XCJzZXNzaW9uVXJpXCI6XCJhaHAtc2Vzc2lvbjovNTMyN2E2YmItOGE1ZC00NjE0LTgyZWItNGJmYWIyYjE1MzdmXCIsXCJ0b29sQ2FsbElkXCI6XCJjdXN0b21fY2FsbF8xZmIwY2JlZmQ1ZmE0MjkwODI4MjExMzRiMWNmNWE3NVwiLFwiZmlsZVBhdGhcIjpcImM6XFxcXFVzZXJzXFxcXGR1eWd1XFxcXE9uZURyaXZlXFxcXERva3VtZW50ZVxcXFxkdXlnaHVhc2dhcnphZGUuZ2l0aHViLmlvXFxcXGFib3V0Lmh0bWxcIixcInBhcnRcIjpcImFmdGVyXCJ9IiwiY29udGVudFJlZiI6dHJ1ZSwiZmlsZVVyaSI6ImZpbGU6Ly8vYyUzQS9Vc2Vycy9kdXlndS9PbmVEcml2ZS9Eb2t1bWVudGUvZHV5Z2h1YXNnYXJ6YWRlLmdpdGh1Yi5pby9hYm91dC5odG1sIn0"
          },
          "diff": {
            "added": 48,
            "removed": 4
          },
          "undoStopId": "custom_call_1fb0cbefd5fa429082821134b1cf5a75"
        },
        {
          "kind": "thinking",
          "id": "5d872269-aa0c-44f6-9f6f-311833f15984",
          "value": "**Focusing on animation details**\n\nI’m considering how to handle the animation for an archery-specific section of my project. It looks like I need to use CSS to remove any motion, particularly for arrow animations. I’ve thought about setting the animation duration to .01ms with just one iteration and removing the class afterward. I also need to ensure that the main JavaScript runs properly and that the archery script is placed after. Finally, I'll need to compile everything into a total source file.",
          "reasoningTimingSource": "provider",
          "reasoningStartedAt": 1796844648634,
          "reasoningDurationMs": 892,
          "generatedTitle": "Focusing on animation details"
        },
        {
          "kind": "toolInvocationSerialized",
          "presentation": "hidden",
          "invocationMessage": {
            "value": "Create [](file:///c%3A/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/js/archery.js)",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "pastTenseMessage": {
            "value": "Edit [](file:///c%3A/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/js/archery.js)",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "isConfirmed": {
            "type": 1
          },
          "isComplete": true,
          "source": {
            "type": "internal",
            "label": "Built-In"
          },
          "toolCallId": "custom_call_c14a69988f374cd8a9f1da488d2023cf",
          "toolId": "apply_patch",
          "summary": {
            "kind": "edit",
            "resources": [
              {
                "uri": {
                  "$mid": 1,
                  "external": "file:///c%3A/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/js/archery.js",
                  "path": "/c:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/js/archery.js",
                  "scheme": "file"
                }
              }
            ]
          },
          "startedAt": 1796844649552,
          "completedAt": 1796844655048
        },
        {
          "kind": "externalEdit",
          "uri": {
            "$mid": 1,
            "fsPath": "c:\\Users\\duygu\\OneDrive\\Dokumente\\duyghuasgarzade.github.io\\js\\archery.js",
            "_sep": 1,
            "external": "file:///c%3A/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/js/archery.js",
            "path": "/c:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/js/archery.js",
            "scheme": "file"
          },
          "editKind": "edit",
          "beforeContentUri": {
            "$mid": 1,
            "external": "vscode-agent-host://local/c%3A/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/js/archery.js?_ah%3DeyJzY2hlbWUiOiJzZXNzaW9uLWRiIiwicXVlcnkiOiJ7XCJzZXNzaW9uVXJpXCI6XCJhaHAtc2Vzc2lvbjovNTMyN2E2YmItOGE1ZC00NjE0LTgyZWItNGJmYWIyYjE1MzdmXCIsXCJ0b29sQ2FsbElkXCI6XCJjdXN0b21fY2FsbF9jMTRhNjk5ODhmMzc0Y2Q4YTlmMWRhNDg4ZDIwMjNjZlwiLFwiZmlsZVBhdGhcIjpcImM6XFxcXFVzZXJzXFxcXGR1eWd1XFxcXE9uZURyaXZlXFxcXERva3VtZW50ZVxcXFxkdXlnaHVhc2dhcnphZGUuZ2l0aHViLmlvXFxcXGpzXFxcXGFyY2hlcnkuanNcIixcInBhcnRcIjpcImJlZm9yZVwifSIsImNvbnRlbnRSZWYiOnRydWUsImZpbGVVcmkiOiJmaWxlOi8vL2MlM0EvVXNlcnMvZHV5Z3UvT25lRHJpdmUvRG9rdW1lbnRlL2R1eWdodWFzZ2FyemFkZS5naXRodWIuaW8vanMvYXJjaGVyeS5qcyJ9",
            "path": "/c:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/js/archery.js",
            "scheme": "vscode-agent-host",
            "authority": "local",
            "query": "_ah=eyJzY2hlbWUiOiJzZXNzaW9uLWRiIiwicXVlcnkiOiJ7XCJzZXNzaW9uVXJpXCI6XCJhaHAtc2Vzc2lvbjovNTMyN2E2YmItOGE1ZC00NjE0LTgyZWItNGJmYWIyYjE1MzdmXCIsXCJ0b29sQ2FsbElkXCI6XCJjdXN0b21fY2FsbF9jMTRhNjk5ODhmMzc0Y2Q4YTlmMWRhNDg4ZDIwMjNjZlwiLFwiZmlsZVBhdGhcIjpcImM6XFxcXFVzZXJzXFxcXGR1eWd1XFxcXE9uZURyaXZlXFxcXERva3VtZW50ZVxcXFxkdXlnaHVhc2dhcnphZGUuZ2l0aHViLmlvXFxcXGpzXFxcXGFyY2hlcnkuanNcIixcInBhcnRcIjpcImJlZm9yZVwifSIsImNvbnRlbnRSZWYiOnRydWUsImZpbGVVcmkiOiJmaWxlOi8vL2MlM0EvVXNlcnMvZHV5Z3UvT25lRHJpdmUvRG9rdW1lbnRlL2R1eWdodWFzZ2FyemFkZS5naXRodWIuaW8vanMvYXJjaGVyeS5qcyJ9"
          },
          "afterContentUri": {
            "$mid": 1,
            "external": "vscode-agent-host://local/c%3A/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/js/archery.js?_ah%3DeyJzY2hlbWUiOiJzZXNzaW9uLWRiIiwicXVlcnkiOiJ7XCJzZXNzaW9uVXJpXCI6XCJhaHAtc2Vzc2lvbjovNTMyN2E2YmItOGE1ZC00NjE0LTgyZWItNGJmYWIyYjE1MzdmXCIsXCJ0b29sQ2FsbElkXCI6XCJjdXN0b21fY2FsbF9jMTRhNjk5ODhmMzc0Y2Q4YTlmMWRhNDg4ZDIwMjNjZlwiLFwiZmlsZVBhdGhcIjpcImM6XFxcXFVzZXJzXFxcXGR1eWd1XFxcXE9uZURyaXZlXFxcXERva3VtZW50ZVxcXFxkdXlnaHVhc2dhcnphZGUuZ2l0aHViLmlvXFxcXGpzXFxcXGFyY2hlcnkuanNcIixcInBhcnRcIjpcImFmdGVyXCJ9IiwiY29udGVudFJlZiI6dHJ1ZSwiZmlsZVVyaSI6ImZpbGU6Ly8vYyUzQS9Vc2Vycy9kdXlndS9PbmVEcml2ZS9Eb2t1bWVudGUvZHV5Z2h1YXNnYXJ6YWRlLmdpdGh1Yi5pby9qcy9hcmNoZXJ5LmpzIn0",
            "path": "/c:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/js/archery.js",
            "scheme": "vscode-agent-host",
            "authority": "local",
            "query": "_ah=eyJzY2hlbWUiOiJzZXNzaW9uLWRiIiwicXVlcnkiOiJ7XCJzZXNzaW9uVXJpXCI6XCJhaHAtc2Vzc2lvbjovNTMyN2E2YmItOGE1ZC00NjE0LTgyZWItNGJmYWIyYjE1MzdmXCIsXCJ0b29sQ2FsbElkXCI6XCJjdXN0b21fY2FsbF9jMTRhNjk5ODhmMzc0Y2Q4YTlmMWRhNDg4ZDIwMjNjZlwiLFwiZmlsZVBhdGhcIjpcImM6XFxcXFVzZXJzXFxcXGR1eWd1XFxcXE9uZURyaXZlXFxcXERva3VtZW50ZVxcXFxkdXlnaHVhc2dhcnphZGUuZ2l0aHViLmlvXFxcXGpzXFxcXGFyY2hlcnkuanNcIixcInBhcnRcIjpcImFmdGVyXCJ9IiwiY29udGVudFJlZiI6dHJ1ZSwiZmlsZVVyaSI6ImZpbGU6Ly8vYyUzQS9Vc2Vycy9kdXlndS9PbmVEcml2ZS9Eb2t1bWVudGUvZHV5Z2h1YXNnYXJ6YWRlLmdpdGh1Yi5pby9qcy9hcmNoZXJ5LmpzIn0"
          },
          "diff": {
            "added": 123,
            "removed": 0
          },
          "undoStopId": "custom_call_c14a69988f374cd8a9f1da488d2023cf"
        },
        {
          "kind": "thinking",
          "id": "008d048b-13d8-46da-bcc9-16dbd454146c",
          "value": "**Writing CSS Selectors**\n\nI need to write CSS selectors for the archery game. First, I’m going to set up the game header and facts panel. I should add the CSS before the placeholder classes and include the `.archery-page` class to define the main container width. For example, I’ll use styles like padding, margin, and font adjustments to ensure everything looks good, including focusing on hover effects for accessibility. Color rings and outlines will be added to give distinct visual feedback as well.",
          "reasoningTimingSource": "provider",
          "reasoningStartedAt": 1796844659002,
          "reasoningDurationMs": 7385,
          "generatedTitle": "Writing CSS Selectors"
        },
        {
          "kind": "toolInvocationSerialized",
          "presentation": "hidden",
          "invocationMessage": {
            "value": "Edit [](file:///c%3A/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/css/style.css)",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "pastTenseMessage": {
            "value": "Edit [](file:///c%3A/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/css/style.css)",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "isConfirmed": {
            "type": 1
          },
          "isComplete": true,
          "source": {
            "type": "internal",
            "label": "Built-In"
          },
          "toolCallId": "custom_call_12f6d40cbc834338ae8c9284c988d49e",
          "toolId": "apply_patch",
          "summary": {
            "kind": "edit",
            "resources": [
              {
                "uri": {
                  "$mid": 1,
                  "external": "file:///c%3A/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/css/style.css",
                  "path": "/c:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/css/style.css",
                  "scheme": "file"
                }
              }
            ]
          },
          "startedAt": 1796844666489,
          "completedAt": 1796844681164
        },
        {
          "kind": "externalEdit",
          "uri": {
            "$mid": 1,
            "fsPath": "c:\\Users\\duygu\\OneDrive\\Dokumente\\duyghuasgarzade.github.io\\css\\style.css",
            "_sep": 1,
            "external": "file:///c%3A/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/css/style.css",
            "path": "/c:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/css/style.css",
            "scheme": "file"
          },
          "editKind": "edit",
          "beforeContentUri": {
            "$mid": 1,
            "path": "/c:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/css/style.css",
            "scheme": "vscode-agent-host",
            "authority": "local",
            "query": "_ah=eyJzY2hlbWUiOiJzZXNzaW9uLWRiIiwicXVlcnkiOiJ7XCJzZXNzaW9uVXJpXCI6XCJhaHAtc2Vzc2lvbjovNTMyN2E2YmItOGE1ZC00NjE0LTgyZWItNGJmYWIyYjE1MzdmXCIsXCJ0b29sQ2FsbElkXCI6XCJjdXN0b21fY2FsbF8xMmY2ZDQwY2JjODM0MzM4YWU4YzkyODRjOTg4ZDQ5ZVwiLFwiZmlsZVBhdGhcIjpcImM6XFxcXFVzZXJzXFxcXGR1eWd1XFxcXE9uZURyaXZlXFxcXERva3VtZW50ZVxcXFxkdXlnaHVhc2dhcnphZGUuZ2l0aHViLmlvXFxcXGNzc1xcXFxzdHlsZS5jc3NcIixcInBhcnRcIjpcImJlZm9yZVwifSIsImNvbnRlbnRSZWYiOnRydWUsImZpbGVVcmkiOiJmaWxlOi8vL2MlM0EvVXNlcnMvZHV5Z3UvT25lRHJpdmUvRG9rdW1lbnRlL2R1eWdodWFzZ2FyemFkZS5naXRodWIuaW8vY3NzL3N0eWxlLmNzcyJ9"
          },
          "afterContentUri": {
            "$mid": 1,
            "path": "/c:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/css/style.css",
            "scheme": "vscode-agent-host",
            "authority": "local",
            "query": "_ah=eyJzY2hlbWUiOiJzZXNzaW9uLWRiIiwicXVlcnkiOiJ7XCJzZXNzaW9uVXJpXCI6XCJhaHAtc2Vzc2lvbjovNTMyN2E2YmItOGE1ZC00NjE0LTgyZWItNGJmYWIyYjE1MzdmXCIsXCJ0b29sQ2FsbElkXCI6XCJjdXN0b21fY2FsbF8xMmY2ZDQwY2JjODM0MzM4YWU4YzkyODRjOTg4ZDQ5ZVwiLFwiZmlsZVBhdGhcIjpcImM6XFxcXFVzZXJzXFxcXGR1eWd1XFxcXE9uZURyaXZlXFxcXERva3VtZW50ZVxcXFxkdXlnaHVhc2dhcnphZGUuZ2l0aHViLmlvXFxcXGNzc1xcXFxzdHlsZS5jc3NcIixcInBhcnRcIjpcImFmdGVyXCJ9IiwiY29udGVudFJlZiI6dHJ1ZSwiZmlsZVVyaSI6ImZpbGU6Ly8vYyUzQS9Vc2Vycy9kdXlndS9PbmVEcml2ZS9Eb2t1bWVudGUvZHV5Z2h1YXNnYXJ6YWRlLmdpdGh1Yi5pby9jc3Mvc3R5bGUuY3NzIn0"
          },
          "diff": {
            "added": 398,
            "removed": 0
          },
          "undoStopId": "custom_call_12f6d40cbc834338ae8c9284c988d49e"
        },
        {
          "kind": "toolInvocationSerialized",
          "presentation": "hidden",
          "invocationMessage": {
            "value": "Edit [](file:///c%3A/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/js/archery.js)",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "pastTenseMessage": {
            "value": "Edit [](file:///c%3A/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/js/archery.js)",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "isConfirmed": {
            "type": 1
          },
          "isComplete": true,
          "source": {
            "type": "internal",
            "label": "Built-In"
          },
          "toolCallId": "custom_call_954c626f188347de9e6276d5a229ff01",
          "toolId": "apply_patch",
          "summary": {
            "kind": "edit",
            "resources": [
              {
                "uri": {
                  "$mid": 1,
                  "external": "file:///c%3A/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/js/archery.js",
                  "path": "/c:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/js/archery.js",
                  "scheme": "file"
                }
              }
            ]
          },
          "startedAt": 1796844685307,
          "completedAt": 1796844687113
        },
        {
          "kind": "externalEdit",
          "uri": {
            "$mid": 1,
            "fsPath": "c:\\Users\\duygu\\OneDrive\\Dokumente\\duyghuasgarzade.github.io\\js\\archery.js",
            "_sep": 1,
            "external": "file:///c%3A/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/js/archery.js",
            "path": "/c:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/js/archery.js",
            "scheme": "file"
          },
          "editKind": "edit",
          "beforeContentUri": {
            "$mid": 1,
            "external": "vscode-agent-host://local/c%3A/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/js/archery.js?_ah%3DeyJzY2hlbWUiOiJzZXNzaW9uLWRiIiwicXVlcnkiOiJ7XCJzZXNzaW9uVXJpXCI6XCJhaHAtc2Vzc2lvbjovNTMyN2E2YmItOGE1ZC00NjE0LTgyZWItNGJmYWIyYjE1MzdmXCIsXCJ0b29sQ2FsbElkXCI6XCJjdXN0b21fY2FsbF85NTRjNjI2ZjE4ODM0N2RlOWU2Mjc2ZDVhMjI5ZmYwMVwiLFwiZmlsZVBhdGhcIjpcImM6XFxcXFVzZXJzXFxcXGR1eWd1XFxcXE9uZURyaXZlXFxcXERva3VtZW50ZVxcXFxkdXlnaHVhc2dhcnphZGUuZ2l0aHViLmlvXFxcXGpzXFxcXGFyY2hlcnkuanNcIixcInBhcnRcIjpcImJlZm9yZVwifSIsImNvbnRlbnRSZWYiOnRydWUsImZpbGVVcmkiOiJmaWxlOi8vL2MlM0EvVXNlcnMvZHV5Z3UvT25lRHJpdmUvRG9rdW1lbnRlL2R1eWdodWFzZ2FyemFkZS5naXRodWIuaW8vanMvYXJjaGVyeS5qcyJ9",
            "path": "/c:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/js/archery.js",
            "scheme": "vscode-agent-host",
            "authority": "local",
            "query": "_ah=eyJzY2hlbWUiOiJzZXNzaW9uLWRiIiwicXVlcnkiOiJ7XCJzZXNzaW9uVXJpXCI6XCJhaHAtc2Vzc2lvbjovNTMyN2E2YmItOGE1ZC00NjE0LTgyZWItNGJmYWIyYjE1MzdmXCIsXCJ0b29sQ2FsbElkXCI6XCJjdXN0b21fY2FsbF85NTRjNjI2ZjE4ODM0N2RlOWU2Mjc2ZDVhMjI5ZmYwMVwiLFwiZmlsZVBhdGhcIjpcImM6XFxcXFVzZXJzXFxcXGR1eWd1XFxcXE9uZURyaXZlXFxcXERva3VtZW50ZVxcXFxkdXlnaHVhc2dhcnphZGUuZ2l0aHViLmlvXFxcXGpzXFxcXGFyY2hlcnkuanNcIixcInBhcnRcIjpcImJlZm9yZVwifSIsImNvbnRlbnRSZWYiOnRydWUsImZpbGVVcmkiOiJmaWxlOi8vL2MlM0EvVXNlcnMvZHV5Z3UvT25lRHJpdmUvRG9rdW1lbnRlL2R1eWdodWFzZ2FyemFkZS5naXRodWIuaW8vanMvYXJjaGVyeS5qcyJ9"
          },
          "afterContentUri": {
            "$mid": 1,
            "external": "vscode-agent-host://local/c%3A/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/js/archery.js?_ah%3DeyJzY2hlbWUiOiJzZXNzaW9uLWRiIiwicXVlcnkiOiJ7XCJzZXNzaW9uVXJpXCI6XCJhaHAtc2Vzc2lvbjovNTMyN2E2YmItOGE1ZC00NjE0LTgyZWItNGJmYWIyYjE1MzdmXCIsXCJ0b29sQ2FsbElkXCI6XCJjdXN0b21fY2FsbF85NTRjNjI2ZjE4ODM0N2RlOWU2Mjc2ZDVhMjI5ZmYwMVwiLFwiZmlsZVBhdGhcIjpcImM6XFxcXFVzZXJzXFxcXGR1eWd1XFxcXE9uZURyaXZlXFxcXERva3VtZW50ZVxcXFxkdXlnaHVhc2dhcnphZGUuZ2l0aHViLmlvXFxcXGpzXFxcXGFyY2hlcnkuanNcIixcInBhcnRcIjpcImFmdGVyXCJ9IiwiY29udGVudFJlZiI6dHJ1ZSwiZmlsZVVyaSI6ImZpbGU6Ly8vYyUzQS9Vc2Vycy9kdXlndS9PbmVEcml2ZS9Eb2t1bWVudGUvZHV5Z2h1YXNnYXJ6YWRlLmdpdGh1Yi5pby9qcy9hcmNoZXJ5LmpzIn0",
            "path": "/c:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/js/archery.js",
            "scheme": "vscode-agent-host",
            "authority": "local",
            "query": "_ah=eyJzY2hlbWUiOiJzZXNzaW9uLWRiIiwicXVlcnkiOiJ7XCJzZXNzaW9uVXJpXCI6XCJhaHAtc2Vzc2lvbjovNTMyN2E2YmItOGE1ZC00NjE0LTgyZWItNGJmYWIyYjE1MzdmXCIsXCJ0b29sQ2FsbElkXCI6XCJjdXN0b21fY2FsbF85NTRjNjI2ZjE4ODM0N2RlOWU2Mjc2ZDVhMjI5ZmYwMVwiLFwiZmlsZVBhdGhcIjpcImM6XFxcXFVzZXJzXFxcXGR1eWd1XFxcXE9uZURyaXZlXFxcXERva3VtZW50ZVxcXFxkdXlnaHVhc2dhcnphZGUuZ2l0aHViLmlvXFxcXGpzXFxcXGFyY2hlcnkuanNcIixcInBhcnRcIjpcImFmdGVyXCJ9IiwiY29udGVudFJlZiI6dHJ1ZSwiZmlsZVVyaSI6ImZpbGU6Ly8vYyUzQS9Vc2Vycy9kdXlndS9PbmVEcml2ZS9Eb2t1bWVudGUvZHV5Z2h1YXNnYXJ6YWRlLmdpdGh1Yi5pby9qcy9hcmNoZXJ5LmpzIn0"
          },
          "diff": {
            "added": 3,
            "removed": 0
          },
          "undoStopId": "custom_call_954c626f188347de9e6276d5a229ff01"
        },
        {
          "kind": "thinking",
          "id": "d5144f13-648e-42fa-9fee-91f2de55d5a2",
          "value": "**Inspecting animation issues**\n\nI need to set the CSS animation duration to 0.72 seconds and configure an 800-millisecond wait for the animation to end after the first click. Some Playwright clicks should target the center of the board, which is good. I'll also inspect the browser console for any errors by using `page.on('pageerror')` collector before executing the snippet. In the page context, I can capture the error list and output it for further analysis.",
          "reasoningTimingSource": "provider",
          "reasoningStartedAt": 1796844692185,
          "reasoningDurationMs": 1123,
          "generatedTitle": "Inspecting animation issues"
        },
        {
          "value": "The game markup, styles, and four-fact array are in place. I’m exercising the full four-shot flow in a browser now, including different landing points, cards, completion, reset, and reduced-motion behavior.",
          "isTrusted": false,
          "supportThemeIcons": false,
          "supportHtml": false
        },
        {
          "kind": "toolInvocationSerialized",
          "invocationMessage": {
            "value": "Running Playwright code...",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "pastTenseMessage": "Browser action failed",
          "isConfirmed": {
            "type": 3,
            "scope": "session"
          },
          "isComplete": true,
          "source": {
            "type": "internal",
            "label": "Built-In"
          },
          "icon": {
            "id": "terminal"
          },
          "resultError": "locator.click: Timeout 10000ms exceeded.\nCall log:\n\u001b[2m  - waiting for locator('#play-again')\u001b[22m\n\u001b[2m    - locator resolved to <button hidden=\"\" type=\"button\" id=\"play-again\" class=\"play-again-button\">Play again</button>\u001b[22m\n\u001b[2m  - attempting click action\u001b[22m\n\u001b[2m    2 × waiting for element to be visible, enabled and stable\u001b[22m\n\u001b[2m      - element is not visible\u001b[22m\n\u001b[2m    - retrying click action\u001b[22m\n\u001b[2m    - waiting 20ms\u001b[22m\n\u001b[2m    2 × waiting for element to be visible, enabled and stable\u001b[22m\n\u001b[2m      - element is not visible\u001b[22m\n\u001b[2m    - retrying click action\u001b[22m\n\u001b[2m      - waiting 100ms\u001b[22m\n\u001b[2m    19 × waiting for element to be visible, enabled and stable\u001b[22m\n\u001b[2m       - element is not visible\u001b[22m\n\u001b[2m     - retrying click action\u001b[22m\n\u001b[2m       - waiting 500ms\u001b[22m\n",
          "resultDetails": {
            "input": "const errors = []; page.on('pageerror', (error) => errors.push(error.message)); await page.emulateMedia({ reducedMotion: 'no-preference' }); await page.setViewportSize({ width: 1280, height: 900 }); await page.goto('file:///C:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/about.html'); const initial = await page.evaluate(() => ({ counter: document.querySelector('#arrows-left').textContent, facts: document.querySelectorAll('.fact-card').length, target: Math.round(document.querySelector('.target-board').getBoundingClientRect().width), overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth, nav: Boolean(document.querySelector('.site-header')), footer: Boolean(document.querySelector('.site-footer')) })); await page.locator('#target-board').click(); await page.waitForTimeout(800); const firstShot = await page.evaluate(() => ({ counter: document.querySelector('#arrows-left').textContent, facts: document.querySelectorAll('.fact-card').length, landed: document.querySelectorAll('.archery-arrow.is-landed').length, firstFact: document.querySelector('.fact-text')?.textContent })); for (let shot = 1; shot < 4; shot += 1) { await page.locator('#shoot-button').click(); await page.waitForTimeout(800); } const completed = await page.evaluate(() => { const board = document.querySelector('.target-board').getBoundingClientRect(); return { counter: document.querySelector('#arrows-left').textContent, facts: Array.from(document.querySelectorAll('.fact-text')).map((item) => item.textContent), landed: document.querySelectorAll('.archery-arrow.is-landed').length, positions: Array.from(document.querySelectorAll('.archery-arrow')).map((arrow) => { const rect = arrow.getBoundingClientRect(); return [Math.round(rect.left + rect.width / 2 - board.left), Math.round(rect.top + rect.height / 2 - board.top)]; }), message: document.querySelector('#game-complete').textContent, messageVisible: !document.querySelector('#game-complete').hidden, resetVisible: !document.querySelector('#play-again').hidden }; }); await page.locator('#play-again').click(); const reset = await page.evaluate(() => ({ counter: document.querySelector('#arrows-left').textContent, facts: document.querySelectorAll('.fact-card').length, arrows: document.querySelectorAll('.archery-arrow').length, completeHidden: document.querySelector('#game-complete').hidden })); await page.setViewportSize({ width: 390, height: 844 }); const mobile = await page.evaluate(() => ({ board: Math.round(document.querySelector('.target-board').getBoundingClientRect().width), overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth, columns: getComputedStyle(document.querySelector('.archery-layout')).gridTemplateColumns })); await page.emulateMedia({ reducedMotion: 'reduce' }); await page.reload(); for (let shot = 0; shot < 4; shot += 1) await page.locator('#shoot-button').click(); const reducedMotion = await page.evaluate(() => ({ counter: document.querySelector('#arrows-left').textContent, facts: document.querySelectorAll('.fact-card').length, landed: document.querySelectorAll('.archery-arrow.is-landed').length, messageVisible: !document.querySelector('#game-complete').hidden })); return { initial, firstShot, completed, reset, mobile, reducedMotion, errors };",
            "inputLanguage": "javascript",
            "output": [
              {
                "type": "embed",
                "isText": true,
                "value": "\"locator.click: Timeout 10000ms exceeded.\\nCall log:\\n\\u001b[2m  - waiting for locator('#play-again')\\u001b[22m\\n\\u001b[2m    - locator resolved to <button hidden=\\\"\\\" type=\\\"button\\\" id=\\\"play-again\\\" class=\\\"play-again-button\\\">Play again</button>\\u001b[22m\\n\\u001b[2m  - attempting click action\\u001b[22m\\n\\u001b[2m    2 × waiting for element to be visible, enabled and stable\\u001b[22m\\n\\u001b[2m      - element is not visible\\u001b[22m\\n\\u001b[2m    - retrying click action\\u001b[22m\\n\\u001b[2m    - waiting 20ms\\u001b[22m\\n\\u001b[2m    2 × waiting for element to be visible, enabled and stable\\u001b[22m\\n\\u001b[2m      - element is not visible\\u001b[22m\\n\\u001b[2m    - retrying click action\\u001b[22m\\n\\u001b[2m      - waiting 100ms\\u001b[22m\\n\\u001b[2m    19 × waiting for element to be visible, enabled and stable\\u001b[22m\\n\\u001b[2m       - element is not visible\\u001b[22m\\n\\u001b[2m     - retrying click action\\u001b[22m\\n\\u001b[2m       - waiting 500ms\\u001b[22m\\n\""
              }
            ],
            "isError": true
          },
          "toolCallId": "call_e0220acb286f4a20935e29a417abd4f6",
          "toolId": "run_playwright_code",
          "startedAt": 1796844697385,
          "completedAt": 1796844712081
        },
        {
          "kind": "thinking",
          "id": "b29f1fe4-cc45-44de-a02f-02cd4aac8122",
          "value": "**Testing file access and browser issues**\n\nI'm planning to test the command `Get-Content js\\archery.js | Select` along with `Get-Item` and `git status`. For the browser, maybe I need to use `page.reload` to inspect any request failures from the recent state. There’s the option to open a new page directly with `openBrowserPage`, but it might have already loaded some content. It seems like there might be a script access issue due to a recent Windows patch, so opening a new page could help resolve that. I'll test `Get-Item` and others too.",
          "reasoningTimingSource": "provider",
          "reasoningStartedAt": 1796844717244,
          "reasoningDurationMs": 2809,
          "generatedTitle": "Testing file access and browser issues"
        },
        {
          "value": "The first browser run exposed a loading issue: the new script request failed, so the game controls never initialized. I’m checking the saved file and browser file access before retrying the interaction tests.",
          "isTrusted": false,
          "supportThemeIcons": false,
          "supportHtml": false
        },
        {
          "kind": "toolInvocationSerialized",
          "invocationMessage": {
            "value": "Running `Test-Path 'js\\archery.js'; Get-Item 'js\\archery.js' | Select-Object FullName,...`",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "isConfirmed": {
            "type": 1
          },
          "isComplete": true,
          "source": {
            "type": "internal",
            "label": "Built-In"
          },
          "toolSpecificData": {
            "kind": "terminal",
            "commandLine": {
              "original": "Test-Path 'js\\archery.js'; Get-Item 'js\\archery.js' | Select-Object FullName,Length,LastWriteTime; Get-Content 'js\\archery.js' -TotalCount 8"
            },
            "editable": false,
            "intention": "Verify the new game script exists",
            "language": "shellscript",
            "terminalToolSessionId": "{\"terminal\":\"agenthost-terminal://shell/5327a6bb-8a5d-4614-82eb-4bfab2b1537f/call_3daca295ede749e4b913bdaa6e5d6454?%7B%22storage%22%3A%22ahp-session%3A%2F5327a6bb-8a5d-4614-82eb-4bfab2b1537f%22%2C%22session%22%3A%22ahp-session%3A%2F5327a6bb-8a5d-4614-82eb-4bfab2b1537f%22%2C%22chat%22%3A%22ahp-chat%3A%2F0d96e351-afad-4de1-9785-c2622fc9dea3%22%2C%22toolCallId%22%3A%22call_3daca295ede749e4b913bdaa6e5d6454%22%7D\",\"session\":\"ahp-session:/5327a6bb-8a5d-4614-82eb-4bfab2b1537f\"}",
            "terminalCommandUri": {
              "$mid": 1,
              "path": "/5327a6bb-8a5d-4614-82eb-4bfab2b1537f/call_3daca295ede749e4b913bdaa6e5d6454",
              "scheme": "agenthost-terminal",
              "authority": "shell",
              "query": "{\"storage\":\"ahp-session:/5327a6bb-8a5d-4614-82eb-4bfab2b1537f\",\"session\":\"ahp-session:/5327a6bb-8a5d-4614-82eb-4bfab2b1537f\",\"chat\":\"ahp-chat:/0d96e351-afad-4de1-9785-c2622fc9dea3\",\"toolCallId\":\"call_3daca295ede749e4b913bdaa6e5d6454\"}"
            },
            "isPty": false,
            "terminalCommandOutput": {
              "text": "True\r\n\r\nFullName                                                                  Length LastWriteTime        \r\n--------                                                                  ------ -------------        \r\nC:\\Users\\duygu\\OneDrive\\Dokumente\\duyghuasgarzade.github.io\\js\\archery.js   4271 12/9/2026 11:31:27 PM\r\nconst facts = [\r\n  \"[Fact 1]\",\r\n  \"[Fact 2]\",\r\n  \"[Fact 3]\",\r\n  \"[Fact 4]\",\r\n];\r\n\r\nconst shotPositions = [\r\n\r\n\r\n"
            },
            "terminalCommandState": {
              "exitCode": 0
            }
          },
          "toolCallId": "call_3daca295ede749e4b913bdaa6e5d6454",
          "toolId": "powershell",
          "summary": {
            "kind": "command"
          },
          "startedAt": 1796844720336,
          "completedAt": 1796844722326
        },
        {
          "kind": "toolInvocationSerialized",
          "invocationMessage": {
            "value": "Running `Get-ChildItem js -Force | Select-Object Name,Length,Attributes; git --no-page...`",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "isConfirmed": {
            "type": 1
          },
          "isComplete": true,
          "source": {
            "type": "internal",
            "label": "Built-In"
          },
          "toolSpecificData": {
            "kind": "terminal",
            "commandLine": {
              "original": "Get-ChildItem js -Force | Select-Object Name,Length,Attributes; git --no-pager status --short"
            },
            "editable": false,
            "intention": "Inspect script directory and worktree",
            "language": "shellscript",
            "terminalToolSessionId": "{\"terminal\":\"agenthost-terminal://shell/5327a6bb-8a5d-4614-82eb-4bfab2b1537f/call_0cfd013bb5474dbab2c3cc8488855dba?%7B%22storage%22%3A%22ahp-session%3A%2F5327a6bb-8a5d-4614-82eb-4bfab2b1537f%22%2C%22session%22%3A%22ahp-session%3A%2F5327a6bb-8a5d-4614-82eb-4bfab2b1537f%22%2C%22chat%22%3A%22ahp-chat%3A%2F0d96e351-afad-4de1-9785-c2622fc9dea3%22%2C%22toolCallId%22%3A%22call_0cfd013bb5474dbab2c3cc8488855dba%22%7D\",\"session\":\"ahp-session:/5327a6bb-8a5d-4614-82eb-4bfab2b1537f\"}",
            "terminalCommandUri": {
              "$mid": 1,
              "path": "/5327a6bb-8a5d-4614-82eb-4bfab2b1537f/call_0cfd013bb5474dbab2c3cc8488855dba",
              "scheme": "agenthost-terminal",
              "authority": "shell",
              "query": "{\"storage\":\"ahp-session:/5327a6bb-8a5d-4614-82eb-4bfab2b1537f\",\"session\":\"ahp-session:/5327a6bb-8a5d-4614-82eb-4bfab2b1537f\",\"chat\":\"ahp-chat:/0d96e351-afad-4de1-9785-c2622fc9dea3\",\"toolCallId\":\"call_0cfd013bb5474dbab2c3cc8488855dba\"}"
            },
            "isPty": false,
            "terminalCommandOutput": {
              "text": "\r\n M about.html\r\n M css/style.css\r\n?? js/archery.js\r\nName       Length            Attributes\r\n----       ------            ----------\r\narchery.js   4271 Archive, ReparsePoint\r\nmain.js      3355 Archive, ReparsePoint\r\n\r\n\r\n"
            },
            "terminalCommandState": {
              "exitCode": 0
            }
          },
          "toolCallId": "call_0cfd013bb5474dbab2c3cc8488855dba",
          "toolId": "powershell",
          "summary": {
            "kind": "command"
          },
          "startedAt": 1796844720390,
          "completedAt": 1796844722551
        },
        {
          "kind": "toolInvocationSerialized",
          "invocationMessage": {
            "value": "Navigating to file:///C:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/js/archery.js in [Browser](vscode-browser:/7546704c-80b0-4ab7-a116-c76ded9b101a?vscodeLinkType=browser)",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "pastTenseMessage": {
            "value": "Navigated to file:///C:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/js/archery.js in [Browser](vscode-browser:/7546704c-80b0-4ab7-a116-c76ded9b101a?vscodeLinkType=browser)",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "isConfirmed": {
            "type": 4
          },
          "isComplete": true,
          "source": {
            "type": "internal",
            "label": "Built-In"
          },
          "icon": {
            "id": "arrow-right"
          },
          "toolCallId": "call_d5086778882f453cbc01cc47f07b5db3",
          "toolId": "navigate_page",
          "startedAt": 1796844720848,
          "completedAt": 1796844785131
        },
        {
          "kind": "toolInvocationSerialized",
          "invocationMessage": {
            "value": "Navigating to file:///C:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/about.html in [Browser](vscode-browser:/7546704c-80b0-4ab7-a116-c76ded9b101a?vscodeLinkType=browser)",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "pastTenseMessage": {
            "value": "Navigated to file:///C:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/about.html in [Browser](vscode-browser:/7546704c-80b0-4ab7-a116-c76ded9b101a?vscodeLinkType=browser)",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "isConfirmed": {
            "type": 3,
            "scope": "session"
          },
          "isComplete": true,
          "source": {
            "type": "internal",
            "label": "Built-In"
          },
          "icon": {
            "id": "arrow-right"
          },
          "toolCallId": "call_7992d2c57a4544c3ab437c3bc080b11b",
          "toolId": "navigate_page",
          "startedAt": 1796844788556,
          "completedAt": 1796844789211
        },
        {
          "kind": "toolInvocationSerialized",
          "invocationMessage": {
            "value": "Running Playwright code...",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "pastTenseMessage": {
            "value": "Ran Playwright code",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "isConfirmed": {
            "type": 3,
            "scope": "session"
          },
          "isComplete": true,
          "source": {
            "type": "internal",
            "label": "Built-In"
          },
          "icon": {
            "id": "terminal"
          },
          "resultDetails": {
            "input": "await page.locator('#target-board').click(); await page.waitForTimeout(800); return await page.evaluate(() => ({ counter: document.querySelector('#arrows-left').textContent, facts: document.querySelectorAll('.fact-card').length, arrows: document.querySelectorAll('.archery-arrow').length, landed: document.querySelectorAll('.archery-arrow.is-landed').length, status: document.querySelector('#game-status').textContent }));",
            "inputLanguage": "javascript",
            "output": [
              {
                "type": "embed",
                "isText": true,
                "value": "{\n  \"counter\": \"4\",\n  \"facts\": 0,\n  \"arrows\": 0,\n  \"landed\": 0,\n  \"status\": \"Aim and shoot to reveal the first fact.\"\n}"
              }
            ],
            "isError": false
          },
          "toolCallId": "call_1451d4ad3f854d7ebe4a6f1323c72b46",
          "toolId": "run_playwright_code",
          "startedAt": 1796844792284,
          "completedAt": 1796844793577
        },
        {
          "kind": "thinking",
          "id": "b33c3f98-e9e9-48d5-90a8-caa5d4af3d45",
          "value": "**Troubleshooting script loading issues**\n\nI’m trying to figure out why the script isn’t loading on the page despite a recent error. I need to check the console for any failed requests or errors. It seems like the initial HTML includes a link to the JavaScript file, but it’s not functioning as expected. I wonder if a page reload or checking the cache might help. I’ll explore the potential file path issues or browser settings affecting loading. I’ll also look into mobile interactions and how the menu behaves.\n\n**Analyzing browser errors**\n\nI need to understand the direct browser errors that are occurring. I should check the HTML script path and ensure the file resource is correct. The script path for `js/archery.js` should be accessible from the page URL in Windows. I can check the console logs for any failures using something like `const failures=[];` and capturing request failures on reload. I’ll monitor for any error events afterward and may need to make separate clicks as necessary to troubleshoot further.",
          "reasoningTimingSource": "provider",
          "reasoningStartedAt": 1796844800598,
          "reasoningDurationMs": 2299
        },
        {
          "kind": "toolInvocationSerialized",
          "invocationMessage": {
            "value": "Running Playwright code...",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "pastTenseMessage": {
            "value": "Ran Playwright code",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "isConfirmed": {
            "type": 3,
            "scope": "session"
          },
          "isComplete": true,
          "source": {
            "type": "internal",
            "label": "Built-In"
          },
          "icon": {
            "id": "terminal"
          },
          "resultDetails": {
            "input": "const failed = []; const errors = []; page.on('requestfailed', (request) => failed.push({ url: request.url(), error: request.failure()?.errorText })); page.on('pageerror', (error) => errors.push(error.message)); await page.reload(); await page.waitForTimeout(300); return { failed, errors, scriptTag: await page.evaluate(() => Array.from(document.scripts).map((script) => script.src)), currentYear: await page.locator('#current-year').textContent() };",
            "inputLanguage": "javascript",
            "output": [
              {
                "type": "embed",
                "isText": true,
                "value": "{\n  \"failed\": [],\n  \"errors\": [\n    \"Identifier 'prefersReducedMotion' has already been declared\"\n  ],\n  \"scriptTag\": [\n    \"file:///C:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/js/main.js\",\n    \"file:///C:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/js/archery.js\"\n  ],\n  \"currentYear\": \"2026\"\n}"
              }
            ],
            "isError": false
          },
          "toolCallId": "call_0d38ad2e7d5f43fe8b6aeadce52a129b",
          "toolId": "run_playwright_code",
          "startedAt": 1796844802985,
          "completedAt": 1796844803881
        },
        {
          "kind": "thinking",
          "id": "7832294d-a3a4-4203-b123-a0565749c0e8",
          "value": "**Considering script modules**\n\nI think I should use the module script with `type=module`, but I notice this changes the default behavior of defer. It seems like top-level bindings become module scoped with this approach. I’m realizing that while relative scripts work, I won’t be able to rely on libraries in the same way. It's a bit complex, but I want to ensure I handle it correctly.\n\n**Evaluating identifier collision**\n\nI'm considering whether there's a potential collision with the top-level identifier \"facts.\" It seems like the \"main\" doesn't have this issue, which is reassuring. I’ll need to mention this in my commentary and focus on diagnosing the collision properly. It's important to address these details to avoid future complications, so I'm on the right track in troubleshooting this!",
          "reasoningTimingSource": "provider",
          "reasoningStartedAt": 1796844808686,
          "reasoningDurationMs": 2958
        },
        {
          "value": "I found the cause: both page scripts declared the same top-level `const`, which stopped the game script from running. I’m renaming the game-specific setting, then I’ll rerun the complete browser checks.",
          "isTrusted": false,
          "supportThemeIcons": false,
          "supportHtml": false
        },
        {
          "kind": "toolInvocationSerialized",
          "presentation": "hidden",
          "invocationMessage": {
            "value": "Edit [](file:///c%3A/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/js/archery.js)",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "pastTenseMessage": {
            "value": "Edit [](file:///c%3A/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/js/archery.js)",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "isConfirmed": {
            "type": 1
          },
          "isComplete": true,
          "source": {
            "type": "internal",
            "label": "Built-In"
          },
          "toolCallId": "custom_call_8b59d547ef53497b883aa956aac77ace",
          "toolId": "apply_patch",
          "summary": {
            "kind": "edit",
            "resources": [
              {
                "uri": {
                  "$mid": 1,
                  "external": "file:///c%3A/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/js/archery.js",
                  "path": "/c:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/js/archery.js",
                  "scheme": "file"
                }
              }
            ]
          },
          "startedAt": 1796844811982,
          "completedAt": 1796844812606
        },
        {
          "kind": "externalEdit",
          "uri": {
            "$mid": 1,
            "fsPath": "c:\\Users\\duygu\\OneDrive\\Dokumente\\duyghuasgarzade.github.io\\js\\archery.js",
            "_sep": 1,
            "external": "file:///c%3A/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/js/archery.js",
            "path": "/c:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/js/archery.js",
            "scheme": "file"
          },
          "editKind": "edit",
          "beforeContentUri": {
            "$mid": 1,
            "external": "vscode-agent-host://local/c%3A/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/js/archery.js?_ah%3DeyJzY2hlbWUiOiJzZXNzaW9uLWRiIiwicXVlcnkiOiJ7XCJzZXNzaW9uVXJpXCI6XCJhaHAtc2Vzc2lvbjovNTMyN2E2YmItOGE1ZC00NjE0LTgyZWItNGJmYWIyYjE1MzdmXCIsXCJ0b29sQ2FsbElkXCI6XCJjdXN0b21fY2FsbF84YjU5ZDU0N2VmNTM0OTdiODgzYWE5NTZhYWM3N2FjZVwiLFwiZmlsZVBhdGhcIjpcImM6XFxcXFVzZXJzXFxcXGR1eWd1XFxcXE9uZURyaXZlXFxcXERva3VtZW50ZVxcXFxkdXlnaHVhc2dhcnphZGUuZ2l0aHViLmlvXFxcXGpzXFxcXGFyY2hlcnkuanNcIixcInBhcnRcIjpcImJlZm9yZVwifSIsImNvbnRlbnRSZWYiOnRydWUsImZpbGVVcmkiOiJmaWxlOi8vL2MlM0EvVXNlcnMvZHV5Z3UvT25lRHJpdmUvRG9rdW1lbnRlL2R1eWdodWFzZ2FyemFkZS5naXRodWIuaW8vanMvYXJjaGVyeS5qcyJ9",
            "path": "/c:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/js/archery.js",
            "scheme": "vscode-agent-host",
            "authority": "local",
            "query": "_ah=eyJzY2hlbWUiOiJzZXNzaW9uLWRiIiwicXVlcnkiOiJ7XCJzZXNzaW9uVXJpXCI6XCJhaHAtc2Vzc2lvbjovNTMyN2E2YmItOGE1ZC00NjE0LTgyZWItNGJmYWIyYjE1MzdmXCIsXCJ0b29sQ2FsbElkXCI6XCJjdXN0b21fY2FsbF84YjU5ZDU0N2VmNTM0OTdiODgzYWE5NTZhYWM3N2FjZVwiLFwiZmlsZVBhdGhcIjpcImM6XFxcXFVzZXJzXFxcXGR1eWd1XFxcXE9uZURyaXZlXFxcXERva3VtZW50ZVxcXFxkdXlnaHVhc2dhcnphZGUuZ2l0aHViLmlvXFxcXGpzXFxcXGFyY2hlcnkuanNcIixcInBhcnRcIjpcImJlZm9yZVwifSIsImNvbnRlbnRSZWYiOnRydWUsImZpbGVVcmkiOiJmaWxlOi8vL2MlM0EvVXNlcnMvZHV5Z3UvT25lRHJpdmUvRG9rdW1lbnRlL2R1eWdodWFzZ2FyemFkZS5naXRodWIuaW8vanMvYXJjaGVyeS5qcyJ9"
          },
          "afterContentUri": {
            "$mid": 1,
            "external": "vscode-agent-host://local/c%3A/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/js/archery.js?_ah%3DeyJzY2hlbWUiOiJzZXNzaW9uLWRiIiwicXVlcnkiOiJ7XCJzZXNzaW9uVXJpXCI6XCJhaHAtc2Vzc2lvbjovNTMyN2E2YmItOGE1ZC00NjE0LTgyZWItNGJmYWIyYjE1MzdmXCIsXCJ0b29sQ2FsbElkXCI6XCJjdXN0b21fY2FsbF84YjU5ZDU0N2VmNTM0OTdiODgzYWE5NTZhYWM3N2FjZVwiLFwiZmlsZVBhdGhcIjpcImM6XFxcXFVzZXJzXFxcXGR1eWd1XFxcXE9uZURyaXZlXFxcXERva3VtZW50ZVxcXFxkdXlnaHVhc2dhcnphZGUuZ2l0aHViLmlvXFxcXGpzXFxcXGFyY2hlcnkuanNcIixcInBhcnRcIjpcImFmdGVyXCJ9IiwiY29udGVudFJlZiI6dHJ1ZSwiZmlsZVVyaSI6ImZpbGU6Ly8vYyUzQS9Vc2Vycy9kdXlndS9PbmVEcml2ZS9Eb2t1bWVudGUvZHV5Z2h1YXNnYXJ6YWRlLmdpdGh1Yi5pby9qcy9hcmNoZXJ5LmpzIn0",
            "path": "/c:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/js/archery.js",
            "scheme": "vscode-agent-host",
            "authority": "local",
            "query": "_ah=eyJzY2hlbWUiOiJzZXNzaW9uLWRiIiwicXVlcnkiOiJ7XCJzZXNzaW9uVXJpXCI6XCJhaHAtc2Vzc2lvbjovNTMyN2E2YmItOGE1ZC00NjE0LTgyZWItNGJmYWIyYjE1MzdmXCIsXCJ0b29sQ2FsbElkXCI6XCJjdXN0b21fY2FsbF84YjU5ZDU0N2VmNTM0OTdiODgzYWE5NTZhYWM3N2FjZVwiLFwiZmlsZVBhdGhcIjpcImM6XFxcXFVzZXJzXFxcXGR1eWd1XFxcXE9uZURyaXZlXFxcXERva3VtZW50ZVxcXFxkdXlnaHVhc2dhcnphZGUuZ2l0aHViLmlvXFxcXGpzXFxcXGFyY2hlcnkuanNcIixcInBhcnRcIjpcImFmdGVyXCJ9IiwiY29udGVudFJlZiI6dHJ1ZSwiZmlsZVVyaSI6ImZpbGU6Ly8vYyUzQS9Vc2Vycy9kdXlndS9PbmVEcml2ZS9Eb2t1bWVudGUvZHV5Z2h1YXNnYXJ6YWRlLmdpdGh1Yi5pby9qcy9hcmNoZXJ5LmpzIn0"
          },
          "diff": {
            "added": 2,
            "removed": 2
          },
          "undoStopId": "custom_call_8b59d547ef53497b883aa956aac77ace"
        },
        {
          "kind": "thinking",
          "id": "e2e0bb39-cbe2-4bda-a23d-460f52d12bd9",
          "value": "**Considering browser testing**\n\nI need to test the browser and reload the current page. I wonder if there might be an identifier collision that could be resolved this way. It seems like the script context needs to be preserved while reloading, but it looks like the lexical scripts would reset. I think I should run the reload command and then click the target afterward to see how that affects everything. Let's see how it goes!",
          "reasoningTimingSource": "provider",
          "reasoningStartedAt": 1796844814117,
          "reasoningDurationMs": 1097,
          "generatedTitle": "Considering browser testing"
        },
        {
          "kind": "toolInvocationSerialized",
          "invocationMessage": {
            "value": "Reloading [Browser](vscode-browser:/7546704c-80b0-4ab7-a116-c76ded9b101a?vscodeLinkType=browser)",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "pastTenseMessage": {
            "value": "Reloaded [Browser](vscode-browser:/7546704c-80b0-4ab7-a116-c76ded9b101a?vscodeLinkType=browser)",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "isConfirmed": {
            "type": 3,
            "scope": "session"
          },
          "isComplete": true,
          "source": {
            "type": "internal",
            "label": "Built-In"
          },
          "icon": {
            "id": "refresh"
          },
          "toolCallId": "call_b5778f8cbd19414192f363954fe159b3",
          "toolId": "navigate_page",
          "startedAt": 1796844815291,
          "completedAt": 1796844816192
        },
        {
          "kind": "toolInvocationSerialized",
          "invocationMessage": {
            "value": "Running Playwright code...",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "pastTenseMessage": {
            "value": "Ran Playwright code",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "isConfirmed": {
            "type": 3,
            "scope": "session"
          },
          "isComplete": true,
          "source": {
            "type": "internal",
            "label": "Built-In"
          },
          "icon": {
            "id": "terminal"
          },
          "resultDetails": {
            "input": "const errors = []; page.on('pageerror', (error) => errors.push(error.message)); await page.emulateMedia({ reducedMotion: 'no-preference' }); await page.setViewportSize({ width: 1280, height: 900 }); await page.reload(); const initial = await page.evaluate(() => ({ counter: document.querySelector('#arrows-left').textContent, facts: document.querySelectorAll('.fact-card').length, target: Math.round(document.querySelector('.target-board').getBoundingClientRect().width), overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth, nav: Boolean(document.querySelector('.site-header')), footer: Boolean(document.querySelector('.site-footer')) })); await page.locator('#target-board').click(); await page.waitForTimeout(800); const firstShot = await page.evaluate(() => ({ counter: document.querySelector('#arrows-left').textContent, facts: document.querySelectorAll('.fact-card').length, landed: document.querySelectorAll('.archery-arrow.is-landed').length, firstFact: document.querySelector('.fact-text')?.textContent })); for (let shot = 1; shot < 4; shot += 1) { await page.locator('#shoot-button').click(); await page.waitForTimeout(800); } const completed = await page.evaluate(() => { const board = document.querySelector('.target-board').getBoundingClientRect(); return { counter: document.querySelector('#arrows-left').textContent, facts: Array.from(document.querySelectorAll('.fact-text')).map((item) => item.textContent), landed: document.querySelectorAll('.archery-arrow.is-landed').length, positions: Array.from(document.querySelectorAll('.archery-arrow')).map((arrow) => { const rect = arrow.getBoundingClientRect(); return [Math.round(rect.left + rect.width / 2 - board.left), Math.round(rect.top + rect.height / 2 - board.top)]; }), message: document.querySelector('#game-complete').textContent, messageVisible: !document.querySelector('#game-complete').hidden, resetVisible: !document.querySelector('#play-again').hidden }; }); await page.locator('#play-again').click(); const reset = await page.evaluate(() => ({ counter: document.querySelector('#arrows-left').textContent, facts: document.querySelectorAll('.fact-card').length, arrows: document.querySelectorAll('.archery-arrow').length, completeHidden: document.querySelector('#game-complete').hidden })); await page.setViewportSize({ width: 390, height: 844 }); const mobile = await page.evaluate(() => ({ board: Math.round(document.querySelector('.target-board').getBoundingClientRect().width), overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth, columns: getComputedStyle(document.querySelector('.archery-layout')).gridTemplateColumns })); await page.emulateMedia({ reducedMotion: 'reduce' }); await page.reload(); for (let shot = 0; shot < 4; shot += 1) await page.locator('#shoot-button').click(); const reducedMotion = await page.evaluate(() => ({ counter: document.querySelector('#arrows-left').textContent, facts: document.querySelectorAll('.fact-card').length, landed: document.querySelectorAll('.archery-arrow.is-landed').length, messageVisible: !document.querySelector('#game-complete').hidden })); return { initial, firstShot, completed, reset, mobile, reducedMotion, errors };",
            "inputLanguage": "javascript",
            "output": [
              {
                "type": "embed",
                "isText": true,
                "value": "{\n  \"initial\": {\n    \"counter\": \"4\",\n    \"facts\": 0,\n    \"target\": 360,\n    \"overflow\": false,\n    \"nav\": true,\n    \"footer\": true\n  },\n  \"firstShot\": {\n    \"counter\": \"3\",\n    \"facts\": 1,\n    \"landed\": 1,\n    \"firstFact\": \"[Fact 1]\"\n  },\n  \"completed\": {\n    \"counter\": \"0\",\n    \"facts\": [\n      \"[Fact 1]\",\n      \"[Fact 2]\",\n      \"[Fact 3]\",\n      \"[Fact 4]\"\n    ],\n    \"landed\": 4,\n    \"positions\": [\n      [\n        133,\n        144\n      ],\n      [\n        223,\n        140\n      ],\n      [\n        148,\n        223\n      ],\n      [\n        227,\n        230\n      ]\n    ],\n    \"message\": \"All 4 arrows landed!\",\n    \"messageVisible\": true,\n    \"resetVisible\": true\n  },\n  \"reset\": {\n    \"counter\": \"4\",\n    \"facts\": 0,\n    \"arrows\": 0,\n    \"completeHidden\": true\n  },\n  \"mobile\": {\n    \"board\": 339,\n    \"overflow\": false,\n    \"columns\": \"338.667px\"\n  },\n  \"reducedMotion\": {\n    \"counter\": \"0\",\n    \"facts\": 4,\n    \"landed\": 4,\n    \"messageVisible\": true\n  },\n  \"errors\": []\n}"
              }
            ],
            "isError": false
          },
          "toolCallId": "call_9aa6b534fcda4cc4abfc9ff33b74fb61",
          "toolId": "run_playwright_code",
          "startedAt": 1796844822571,
          "completedAt": 1796844827819
        },
        {
          "kind": "thinking",
          "id": "f80375da-54ec-423b-afb4-32f02267e385",
          "value": "**Validating game updates**\n\nI’m considering how to support the shoot button and target click, and I'm happy that the animation arrows persist after landing and fade in nicely! The previous card remains visible, and the end message resets, which is good. I’ve reduced the motion, so the skip arrow flight works fine. Now, I need to perform a final validation, possibly using `git diff --check` to inspect the game’s HTML and JS. Maybe I could also run a PowerShell command to check the exact facts count.\n\n**Checking modifications and changes**\n\nI’m considering the user task and if the index or prior changes are committed. The status shows that modifications were made, particularly with CSS in chat3 and archery. I’ll do a `git diff` to review those changes, which includes architectural styles alongside previously committed CSS. It seems fine, but maybe I should do a final validation diff check now, using PowerShell to categorize my commentary on those changes.",
          "reasoningTimingSource": "provider",
          "reasoningStartedAt": 1796844833063,
          "reasoningDurationMs": 4031
        },
        {
          "value": "The full game flow now passes in the browser, including all four distinct arrow positions, fact cards, reset, mobile layout, and reduced-motion mode. I’m running the final whitespace and worktree check.",
          "isTrusted": false,
          "supportThemeIcons": false,
          "supportHtml": false
        },
        {
          "kind": "toolInvocationSerialized",
          "invocationMessage": {
            "value": "Running `git --no-pager diff --check; if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE };...`",
            "isTrusted": false,
            "supportThemeIcons": false,
            "supportHtml": false,
            "supportAlertSyntax": false
          },
          "isConfirmed": {
            "type": 1
          },
          "isComplete": true,
          "source": {
            "type": "internal",
            "label": "Built-In"
          },
          "toolSpecificData": {
            "kind": "terminal",
            "commandLine": {
              "original": "git --no-pager diff --check; if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }; git --no-pager status --short; $facts = Select-String -Path 'js\\archery.js' -Pattern '^  \"\\[Fact [1-4]\\]\",$'; if ($facts.Count -ne 4) { throw 'Expected exactly four editable facts.' }; Write-Output 'Whitespace check passed; four editable fact entries confirmed.'"
            },
            "editable": false,
            "intention": "Run final diff and fact-count checks",
            "language": "shellscript",
            "terminalToolSessionId": "{\"terminal\":\"agenthost-terminal://shell/5327a6bb-8a5d-4614-82eb-4bfab2b1537f/call_d1771532f84d472cb84afe7386c296f8?%7B%22storage%22%3A%22ahp-session%3A%2F5327a6bb-8a5d-4614-82eb-4bfab2b1537f%22%2C%22session%22%3A%22ahp-session%3A%2F5327a6bb-8a5d-4614-82eb-4bfab2b1537f%22%2C%22chat%22%3A%22ahp-chat%3A%2F0d96e351-afad-4de1-9785-c2622fc9dea3%22%2C%22toolCallId%22%3A%22call_d1771532f84d472cb84afe7386c296f8%22%7D\",\"session\":\"ahp-session:/5327a6bb-8a5d-4614-82eb-4bfab2b1537f\"}",
            "terminalCommandUri": {
              "$mid": 1,
              "path": "/5327a6bb-8a5d-4614-82eb-4bfab2b1537f/call_d1771532f84d472cb84afe7386c296f8",
              "scheme": "agenthost-terminal",
              "authority": "shell",
              "query": "{\"storage\":\"ahp-session:/5327a6bb-8a5d-4614-82eb-4bfab2b1537f\",\"session\":\"ahp-session:/5327a6bb-8a5d-4614-82eb-4bfab2b1537f\",\"chat\":\"ahp-chat:/0d96e351-afad-4de1-9785-c2622fc9dea3\",\"toolCallId\":\"call_d1771532f84d472cb84afe7386c296f8\"}"
            },
            "isPty": false,
            "terminalCommandOutput": {
              "text": " M about.html\r\n M css/style.css\r\n?? js/archery.js\r\nWhitespace check passed; four editable fact entries confirmed.\r\n"
            },
            "terminalCommandState": {
              "exitCode": 0
            }
          },
          "toolCallId": "call_d1771532f84d472cb84afe7386c296f8",
          "toolId": "powershell",
          "summary": {
            "kind": "command"
          },
          "startedAt": 1796844837542,
          "completedAt": 1796844839151
        },
        {
          "kind": "thinking",
          "id": "35286d55-91c3-4c74-a0b6-46edf4e82cc7",
          "value": "**Checking final details**\n\nIt looks like I need to finalize everything with the files and links. I'm not sure what happened to the status; it seems like the user might have cleaned something up, but that's okay. I’ll focus on mentioning the CSS, game logic, and any tests that need to be noted. I want to keep things concise, so I’ll make sure everything is clear and to the point without any extra fluff.",
          "reasoningTimingSource": "provider",
          "reasoningStartedAt": 1796844840591,
          "reasoningDurationMs": 810,
          "generatedTitle": "Checking final details"
        },
        {
          "value": "Built the About-page archery game with a clickable target and Shoot button, exactly four arrows, four editable facts in [archery.js](/C:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/js/archery.js), animated fact cards, and a Play again reset. The existing navigation and footer remain in [about.html](/C:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/about.html).\n\nAdded responsive styling and reduced-motion support in [style.css](/C:/Users/duygu/OneDrive/Dokumente/duyghuasgarzade.github.io/css/style.css). Browser checks passed for all four distinct arrow landings, facts, reset, mobile layout, and reduced-motion mode; `git diff --check` passed.",
          "isTrusted": false,
          "supportThemeIcons": false,
          "supportHtml": false
        }
      ],
      "agent": {
        "id": "agent-host-copilotcli",
        "name": "agent-host-copilotcli",
        "fullName": "Copilot",
        "description": "Copilot SDK agent running in the local agent host process",
        "extensionId": {
          "value": "vscode.agent-host",
          "_lower": "vscode.agent-host"
        },
        "extensionPublisherId": "vscode",
        "extensionDisplayName": "Agent Host",
        "isDefault": false,
        "isDynamic": true,
        "isCore": true,
        "metadata": {
          "themeIcon": {
            "id": "copilot"
          }
        },
        "slashCommands": [],
        "locations": [
          "panel"
        ],
        "modes": [
          "agent",
          "ask"
        ],
        "disambiguation": []
      },
      "timestamp": 1796844579649,
      "modelId": "agent-host-copilotcli:auto",
      "modelConfiguration": {
        "tier": "balance",
        "vscode.modelConfiguration.tier.source": "default"
      },
      "modeInfo": {
        "kind": "agent",
        "isBuiltin": true,
        "telemetryModeId": "agent",
        "telemetryModeName": "agent",
        "permissionLevel": "default"
      },
      "responseId": "response_ba4ed234-2a08-4bca-bf91-4cbe53e1965a",
      "result": {
        "timings": {
          "firstProgress": 3213,
          "totalElapsed": 263121
        },
        "details": "Copilot Fusion (gpt-6-luna) • 2.8 credits"
      },
      "responseMarkdownInfo": [],
      "followups": [],
      "modelState": {
        "value": 1,
        "completedAt": 1796844843061
      },
      "contentReferences": [],
      "codeCitations": [],
      "responseTimestamp": 1796844579649,
      "timeSpentWaiting": 63482,
      "promptTokens": 100769,
      "completionTokens": 21772,
      "lastCallCompletionTokens": 219,
      "latestModelCall": {
        "duration": 2343,
        "outputTokens": 219
      },
      "copilotCredits": 2.8198035,
      "modelTotals": [
        {
          "model": "gpt-6-luna",
          "inputTokens": 1347676,
          "cachedTokens": 1314316,
          "outputTokens": 21772
        }
      ],
      "sessionCopilotCredits": 6.8749285,
      "sessionCopilotCreditsStatus": "complete",
      "elapsedMs": 199930
    }
  ]
}