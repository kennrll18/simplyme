# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Milestone

1. Do all the frontend part
2. Add redux
3. Design API
4. integrate api with frontend

## Installation

Prereq: You must have NPM and Node installed

```
$ git clone [repoURL] && cd [folder]
$ npm install
$ npm start
```

## Deploying

1. npm run rbuild
2. sls deploy
3. Setup route 53

- Add record set Type A for root domain (simplymebio.code200.dev)
- Create certificate

2. Deploying to a specific env: ex. dev

```
$ npm run createDomain:dev
$ npm deploy:dev
```

3. Add auth domain to route 53 with the cloudfront distribution from Cognito domain
4. add to SES Policy
   `{
    "Version": "2008-10-17",
    "Statement": [
        {
            "Sid": "stmt1584304557636",
            "Effect": "Allow",
            "Principal": {
                "Service": "cognito-idp.amazonaws.com"
            },
            "Action": [
                "ses:SendEmail",
                "ses:SendRawEmail"
            ],
            "Resource": "arn:aws:ses:us-east-1:378789615115:identity/parklers.com"
        }
    ]
}`
5. Add record set for email domain verification
   6.Run the following:

```
$ npm run updateCognitoEmail:dev
```

## TODO

- [x] home page
- [x] update home page
- [x] bugfix: fix error on customize your card - showing card id is taken when empty
- [x] bugfix: navbar not updating when signin/signout
- [x] SignUp
- [x] Login
- [ ] Forgot Password
- [ ] fix routes: when user tries to access unrestricted pages go to login with redirect url param
- [x] Edit Profile
- [x] tiktok/pinterest/facebook/snapchat/discord/x/instagram/github/youtube/linkedin
- [x] display qr code for custom links
- [ ] how to display qr code for social media
- [x] add custom links component
- [x] add custom links social media component
- [x] Share Modal Component
- [x] View Profile
- [x] upload photo or create your own avatar
- [ ] allow only 3 links in API
- [ ] dark mode
- [x] Logo
- [x] Contact Page Customer Support
- [x] Delete Account Page
- [x] allow user to delete QR
- [x] Privacy Page
- [ ] Cookie auth
- [x] connect share modal for the view page
- [x] update profile page to have links to people page
- [x] and update action buttons call/text/email
- [x] save contact when on other's page
- [x] remove contact when on other's page
- [ ] bugfix: update the icon in other's page when adding/removing contact
- [ ] update settings page
- [ ] allow user to favorite people in people's page
- [x] skeleton loading for people's page
- [x] add search feature in people page
- [x] edit page for the qr?
- [x] update no contacts in peoples page
- [x] update page not found
- [x] update user not found
- [x] update no qr code - create a new one

Paid version????

- adding logo
- stats
- more theme color
- photo background
- background for the whole page
- customizable font color
- more featured links urls
- custom domain
- email notification when user add to contact
