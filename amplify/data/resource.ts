import { a, defineData, type ClientSchema } from '@aws-amplify/backend';

const schema = a.schema({
  Post: a.model({
    caption: a.string(),
    email: a.string(),
    userId: a.string(),
    date: a.string(),
    imagePath: a.string()
  })
    .authorization(allow => [
      allow.authenticated().to(['read']),
      allow.ownerDefinedIn("userId")
        .identityClaim('sub')
        .to(['create', 'update', 'delete']),
    ])
});

// Used for code completion / highlighting when making requests from frontend
export type Schema = ClientSchema<typeof schema>;

// defines the data resource to be deployed
export const data = defineData({
  schema,
  authorizationModes: {
    defaultAuthorizationMode: 'userPool',
  }
});
