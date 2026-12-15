export const img=(id,w=900)=>`https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;
export const CATS={tee:['Futbolkalar','T-shirts','Футболки'],shirt:['Ko‘ylaklar','Shirts','Рубашки'],hoodie:['Xudilar','Hoodies','Худи'],jacket:['Kurtkalar','Jackets','Куртки'],suit:['Kostyumlar','Suits','Костюмы'],pants:['Shimlar','Trousers','Брюки'],shoes:['Poyabzal','Shoes','Обувь'],acc:['Aksessuarlar','Accessories','Аксессуары']};
export const P=`Essential Tee|tee|19|1521572163474-6864f9cf17ab
Noir Tee|tee|22|1583743814966-8936f5b7be1a
Heavyweight Tee|tee|27|1618354691373-d851c5c3a990
Oxford Shirt|shirt|49|1596755094514-f87e34085b2c
Blue Poplin Shirt|shirt|55|1602810318383-e386cc2a3ccf
Studio Hoodie|hoodie|59|1556821840-3a63f95609a7
Cloud Hoodie|hoodie|64|1620799140408-edc6dcb6d633
Rider Leather Jacket|jacket|189|1551028719-00167b16eac5
Field Jacket|jacket|129|1591047139829-d91aecb6caea
Moto Jacket|jacket|159|1520975954732-35dd22299614
Milano Suit|suit|290|1594938298603-c8148c4dae35
Boardroom Suit|suit|320|1507679799987-c73779587ccf
Evening Suit|suit|350|1617137968427-85924c800a22
Tailored Chino|pants|65|1473966968600-fa801b869a1a
Straight Denim|pants|72|1542272604-787c3835535d
Court Sneaker|shoes|98|1549298916-b41d501d3772
Derby Classic|shoes|145|1614252235316-8c857d38b5f4
Trail Boot|shoes|165|1608256246200-53e635b5b65f
Daily Backpack|acc|68|1553062407-98eeb64c6a62
Heritage Watch|acc|175|1524592094714-0f0654e20314
Sun Frame|acc|45|1511499767150-a48a237f0083
Card Wallet|acc|39|1627123424574-724758594e93
Washed Tee|tee|24|1562157873-818bc0726f68
Street Tee|tee|23|1503341504253-dff4815485f1
White Dress Shirt|shirt|52|1598033129183-c4f50c736f10
Weekend Shirt|shirt|47|1607345366928-199ea26cfe3e
Core Sweat Hoodie|hoodie|62|1578587018452-892bacefd3f2
City Coat|jacket|210|1544022613-e87ca75a784a
Slim Trousers|pants|69|1624378439575-d8705ad7ae80
Faded Jeans|pants|76|1604176354204-9268737828e4
Canvas Low|shoes|79|1525966222134-fcfa99b8ae77
Runner Pro|shoes|115|1560769629-975ec94e6a86
Chelsea Boot|shoes|158|1638247025967-b4e38f787b76
Logo Cap|acc|25|1588850561407-ed78c282e89b
Steel Watch|acc|195|1523275335684-37898b6baf30`.split('\n').map((l,i)=>{const [n,c,p,im]=l.split('|');return{i,n,c,p:+p,im,sz:c=='shoes'?['40','41','42','43','44']:c=='acc'?['OS']:c=='suit'?['46','48','50','52','54']:['S','M','L','XL','XXL']}});
const S={shop:['Katalog','Shop','Каталог'],all:['Barchasi','All','Все'],hero:['Erkakcha|uslub','Made for|men','Мужской|характер'],lead:['Aniq bichim. Sifatli mato. Ortiqcha hech narsa.','Sharp cuts. Honest fabrics. Nothing extra.','Точный крой. Честные ткани. Ничего лишнего.'],go:['Kolleksiyani ko‘rish','Explore the collection','Смотреть коллекцию'],look:['Mavsum tanlovi','Season edit','Выбор сезона'],new:['Yangi kelganlar','New arrivals','Новинки'],mani:['Yaxshi kiyim baland gapirmaydi. U o‘zi sezilib turadi.','Good clothes do not shout. They are noticed anyway.','Хорошая одежда не кричит. Её замечают и так.'],search:['Qidiruv','Search','Поиск'],bag:['Savat','Bag','Корзина'],wish:['Saralangan','Saved','Избранное'],add:['Savatga qo‘shish','Add to bag','В корзину'],added:['Savatga qo‘shildi','Added to bag','Добавлено'],pick:['O‘lchamni tanlang','Choose a size','Выберите размер'],size:['O‘lcham','Size','Размер'],guide:['O‘lchamlar jadvali','Size guide','Таблица размеров'],chest:['Ko‘krak, sm','Chest, cm','Грудь, см'],empty:['Hozircha bo‘sh','Nothing here yet','Пока пусто'],total:['Jami','Total','Итого'],name:['Ism','Name','Имя'],phone:['Telefon','Phone','Телефон'],city:['Shahar','City','Город'],addr:['Manzil','Address','Адрес'],err:['To‘g‘ri to‘ldiring','Check this field','Проверьте поле'],done:['Sinov buyurtmasi qabul qilindi. To‘lov olinmadi.','Demo order received. No payment taken.','Демо-заказ принят. Оплата не списана.'],sort:['Saralash','Sort','Сортировка'],low:['Arzondan','Low price','Дешевле'],high:['Qimmatdan','High price','Дороже'],desc:['Kundalik hayot uchun puxta tikilgan, qulay bichimli model.','A carefully made, comfortable piece for daily life.','Удобная, аккуратно сшитая вещь на каждый день.']};
export const tr=l=>k=>S[k][['uz','en','ru'].indexOf(l)];
// NAMUNA NARXLAR: har bir keyingi o‘lchamga qo‘shiladigan summa. Haqiqiy narxlar bilan almashtiring.
const STEP={tee:2,shirt:3,hoodie:4,jacket:8,suit:15,pants:3,shoes:5,acc:0};
export const price=(p,s)=>p.p+Math.max(0,p.sz.indexOf(s))*STEP[p.c];
export const range=p=>{const hi=price(p,p.sz[p.sz.length-1]);return hi>p.p?`$${p.p} – $${hi}`:`$${p.p}`};
