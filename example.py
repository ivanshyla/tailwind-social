from tailwind_social import Client
api = Client()
print('Connected:', len(api.accounts()))
post = api.draft('Product preview for review')
print(post['id'], post['status'])
