'use strict';
class TailwindSocialApi {
  name='tailwindSocialApi';
  displayName='Tailwind Social API';
  documentationUrl='https://social.tailwind.reviews/docs/authentication';
  properties=[{displayName:'Workspace API Key',name:'apiKey',type:'string',typeOptions:{password:true},default:'',required:true}];
  authenticate={type:'generic',properties:{headers:{Authorization:'=Bearer {{$credentials.apiKey}}'}}};
  test={request:{baseURL:'https://social.tailwind.reviews',url:'/api/social-accounts',method:'GET'}};
}
module.exports={TailwindSocialApi};
