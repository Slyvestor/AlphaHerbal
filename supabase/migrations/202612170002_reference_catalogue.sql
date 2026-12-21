-- Reference catalogue transcribed from the publicly accessible prior website.
-- Rows remain unpublished until Herbal Alive confirms prices, labels and stock.
with cats as (select id,slug from public.product_categories)
insert into public.products(category_id,slug,name,description,price_cents,currency,size,is_available,is_published,is_featured,details)
select c.id,x.slug,x.name,x.description,x.price,'ZAR',x.size,false,false,x.featured,jsonb_build_object('reference_source','https://www.Herbal Alive.co.za/','client_confirmation_required',true,'image_path',x.image,'ingredients',x.ingredients)
from (values
 ('wellness','herbal-tonic','Herbal Alive Tonic','A daily botanical tonic formulated with botanical oils and extracts. See the current label for approved use and full formula.',25000,'250 mL',true,'/assets/tonic-botanical.webp',array['Chrysanthemum oil','Geranium oil','Peppermint oil','Neem oil','Oregano oil','Lemongrass oil','Citronella oil','Cedarwood oil','Cinnamon oil','Clove oil','Garlic extract','Processed kelp','Coconut oil']),
 ('skin-care','skin-relief-spray','Herbal Alive Skin Relief Spray','A fine botanical mist for irritated and sensitive skin. The spray offers a cooling sensation and reaches tender areas without rubbing.',18000,'150 mL',true,'/assets/skin-spray-botanical.webp',array['Coconut oil','Cedarwood oil','Chrysanthemum oil','Cinnamon oil','Geranium oil','Corn oil','Neem oil','Garlic extracts']),
 ('skin-care','skin-relief-cream','Herbal Alive Skin Relief Cream','A rich botanical moisturising cream for everyday skin care. Confirm approved label copy and use instructions before publication.',25000,'100 g',false,'/assets/skin-cream-botanical.webp',array['Coconut oil','Cedarwood oil','Chrysanthemum oil','Cinnamon oil','Geranium oil','Corn oil','Neem oil','Garlic extracts']),
 ('muscle-joint-care','pain-relief-spray','Herbal Alive Pain Relief Spray','A topical botanical spray with menthol and camphor. See the current product label for approved use and directions.',18000,'150 mL',true,'/assets/pain-spray-botanical.webp',array['Chrysanthemum oil','Geranium oil','Peppermint oil','Neem oil','Oregano oil','Lemongrass oil','Citronella oil','Cedarwood oil','Cinnamon oil','Clove oil','Garlic extract','Processed kelp','Coconut oil','Menthol','Camphor']),
 ('muscle-joint-care','pain-relief-rub','Herbal Alive Pain Relief Rub','A topical rub blending botanical oils with menthol and camphor for massage over tired muscles and stiff joints.',28000,'100 g',false,'/assets/pain-rub-botanical.webp',array['Chrysanthemum oil','Geranium oil','Peppermint oil','Neem oil','Oregano oil','Lemongrass oil','Citronella oil','Cedarwood oil','Cinnamon oil','Clove oil','Garlic extract','Processed kelp','Coconut oil','Menthol','Camphor'])
) as x(category_slug,slug,name,description,price,size,featured,image,ingredients)
join cats c on c.slug=x.category_slug
on conflict(slug) do nothing;

insert into public.ingredients(slug,name,description,image_path,is_published) values
 ('cedarwood-oil','Cedarwood oil','Name and product associations are transcribed from public product catalogue; no properties are asserted.','/assets/ingredients/cedarwood.webp',false),
 ('coconut-oil','Coconut oil','Name and product associations are transcribed from public product catalogue; no properties are asserted.','/assets/ingredients/coconut.webp',false),
 ('neem-oil','Neem oil','Name and product associations are transcribed from public product catalogue; no properties are asserted.','/assets/ingredients/neem.webp',false),
 ('peppermint-oil','Peppermint oil','Name and product associations are transcribed from public product catalogue; no properties are asserted.','/assets/ingredients/peppermint.webp',false),
 ('geranium-oil','Geranium oil','Name and product associations are transcribed from public product catalogue; no properties are asserted.','/assets/ingredients/geranium.webp',false),
 ('lemongrass-oil','Lemongrass oil','Name and product associations are transcribed from public product catalogue; no properties are asserted.','/assets/ingredients/lemongrass.webp',false)
on conflict(slug) do nothing;

insert into public.website_settings(key,value) values
 ('whatsapp_number',jsonb_build_object('value','','requires_confirmation',true)),
 ('business_email',jsonb_build_object('value','','requires_confirmation',true)),
 ('social_links',jsonb_build_object('facebook','https://www.facebook.com/Herbal Alive.info','verified_from_reference',true)),
 ('business_hours',jsonb_build_object('value','','requires_confirmation',true))
on conflict(key) do nothing;
