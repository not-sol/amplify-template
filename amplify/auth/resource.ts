import { defineAuth } from '@aws-amplify/backend';

export const auth = defineAuth({
	loginWith: {
		email: {
			verificationEmailStyle: "CODE",
			verificationEmailSubject: "Wassup Manan-app!",
			verificationEmailBody: (createCode) => `Gamita ni nga code para i-confirm imong account: ${createCode()}`,
		},
	},
	multifactor: {
		mode: 'REQUIRED',
		totp: true,
	},
})
