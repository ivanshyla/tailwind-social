import { client } from './tailwind_social.mjs';
const api = client();
console.log('Connected:', (await api.accounts()).length);
const post = await api.draft('Product preview for review');
console.log(post.id, post.status);
