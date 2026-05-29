import { defineStorage } from '@aws-amplify/backend';

export const storage = defineStorage({
  name: 'postsBucket',
  access: (allow) => ({
    'post-pictures/{entity_id}/*': [
      allow.authenticated.to(['read']),
      allow.entity('identity').to(['read', 'write', 'delete'])
    ],
  })
});
