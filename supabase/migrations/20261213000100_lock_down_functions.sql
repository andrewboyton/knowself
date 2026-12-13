-- Trigger functions are not part of the API; organisation lookups need a signed-in user.
revoke execute on function public.handle_new_user() from public, anon, authenticated;
revoke execute on function public.touch_updated_at() from public, anon, authenticated;
revoke execute on function public.preview_organisation(text) from anon;
revoke execute on function public.join_organisation(text) from anon;
