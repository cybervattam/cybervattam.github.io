---
title: 'Authentication & Authorization'
date: 2022-08-18
draft: false
weight: 10
tags: ["Cybersecurity","Identity and Access Management"]
---

<img src="/images/en/cybersecurity/iam/iam-authn-icon.png" alt="Authentication & Authorization" loading="lazy">

### __Authentication__ - __Verifying an identity__

Authentication is the process of verifying a user's credentials, identifying the user, and granting access to a network resource.

Verification is performed by confirming the validity of an attribute or piece of data claimed by an identity.

Examples include a username and password, biometric data, or a government-issued identity card.

It verifies the user's credentials.

It takes place before authorization.

<br>
<img src="/images/en/cybersecurity/iam/iam-authz-icon.png" alt="Authentication & Authorization" loading="lazy">

### __Authorization__ - __Granting permissions to an identity__


Authorization is the process of verifying the privileges or permissions that an authenticated user has to access system resources.

It is performed by checking the permissions or privileges granted to the user by an authoritative system, such as an identity provider.

It verifies the user's permissions for specific resources.

It takes place after authentication is complete.

{{< box type="note" title="Try this" >}}
[Open Policy Agent Playground](https://play.openpolicyagent.org/)

Replace the sample policy with the Rego below and set **INPUT** to `{"role":"student"}`. Predict whether editing is allowed, then click **Evaluate**. Repeat with `teacher` and compare the `allow_edit` results. The playground runs in your browser.

~~~rego
package classroom

default allow_edit := false

allow_edit if input.role == "teacher"
~~~
{{< /box >}}
