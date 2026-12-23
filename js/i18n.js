'use strict';
window.AlbumI18n = (() => {
 const rows = [
 ['EUROPE JOURNEY 2026','EUROPE JOURNEY 2026','VOYAGE EN EUROPE 2026','EUROPAREISE 2026'],
 ['アルバムへ進む','Skip to album',"Aller à l’album",'Zum Album'],
 ['アルバムのトップへ','Album home',"Accueil de l’album",'Album-Startseite'],
 ['メインナビゲーション','Main navigation','Navigation principale','Hauptnavigation'],
 ['ハイライト','Highlights','Temps forts','Höhepunkte'],
 ['日付から見る','Browse by date','Parcourir par date','Nach Datum ansehen'],
 ['A PERSONAL TRAVEL JOURNAL','A PERSONAL TRAVEL JOURNAL','UN CARNET DE VOYAGE PERSONNEL','EIN PERSÖNLICHES REISETAGEBUCH'],
 ['FRANCE · GERMANY · BELGIUM','FRANCE · GERMANY · BELGIUM','FRANCE · ALLEMAGNE · BELGIQUE','FRANKREICH · DEUTSCHLAND · BELGIEN'],
 ['FRANCE / GERMANY / BELGIUM','FRANCE / GERMANY / BELGIUM','FRANCE / ALLEMAGNE / BELGIQUE','FRANKREICH / DEUTSCHLAND / BELGIEN'],
 ['EUROPE','EUROPE','EUROPE','EUROPA'],
 ['JOURNEY','JOURNEY','VOYAGE','REISE'],
 ['JOURNEY / 2026','JOURNEY / 2026','VOYAGE / 2026','REISE / 2026'],
 ['出会いを、もう一度。','Relive the encounters.','Revivez les rencontres.','Begegnungen neu erleben.'],
 ['笑顔と乾杯でつなぐ、ヨーロッパの記憶。','Memories of Europe, shared in smiles and toasts.','Des souvenirs d’Europe, entre sourires et verres levés.','Erinnerungen an Europa, voller Lächeln und gemeinsamer Momente.'],
 ['旅のアルバムを見る','Explore the album',"Découvrir l’album",'Album entdecken'],
 ['AUG 27 — SEP 10, 2026','AUG 27 — SEP 10, 2026','27 AOÛT — 10 SEPT. 2026','27. AUG. — 10. SEPT. 2026'],
 ['15 DAYS · 3 COUNTRIES','15 DAYS · 3 COUNTRIES','15 JOURS · 3 PAYS','15 TAGE · 3 LÄNDER'],
 ['アルバムについて','About the album',"À propos de l’album",'Über das Album'],
 ['THE MOMENTS WE SHARE','THE MOMENTS WE SHARE','LES INSTANTS PARTAGÉS','GEMEINSAME MOMENTE'],
 ['景色の向こうに、','Beyond the scenery,','Au-delà des paysages,','Hinter den Landschaften'],
 ['一緒に過ごした人がいる。','the people we shared it with.','les personnes avec qui nous avons voyagé.','stehen die Menschen an unserer Seite.'],
 ['テーブルを囲んだひととき。街角で交わした笑顔。','Moments around the table. Smiles exchanged on street corners.','Des moments à table. Des sourires au détour des rues.','Gemeinsame Stunden am Tisch. Ein Lächeln an der Straßenecke.'],
 ['写真と動画で、旅の日々をゆっくりたどります。','Take your time exploring the journey in photos and videos.','Parcourez tranquillement le voyage en photos et vidéos.','Die Reise in Fotos und Videos in Ruhe wiederentdecken.'],
 ['アルバムを読み込んでいます…','Loading album…',"Chargement de l’album…",'Album wird geladen…'],
 ['FAVORITE MEMORIES','FAVORITE MEMORIES','SOUVENIRS PRÉFÉRÉS','LIEBLINGSERINNERUNGEN'],
 ['旅のハイライト','Journey highlights','Les temps forts du voyage','Höhepunkte der Reise'],
 ['心に残る、いくつかの場面。','A few unforgettable moments.','Quelques instants inoubliables.','Einige unvergessliche Augenblicke.'],
 ['FOLLOW THE JOURNEY','FOLLOW THE JOURNEY','AU FIL DU VOYAGE','DER REISE FOLGEN'],
 ['日々の記憶','Memories by day','Souvenirs au fil des jours','Erinnerungen nach Tagen'],
 ['日付一覧に戻る','Back to dates','Retour aux dates','Zur Datumsübersicht'],
 ['表示の絞り込み','Filter the album',"Filtrer l’album",'Album filtern'],
 ['撮影日から選ぶ','Choose a date','Choisir une date','Datum auswählen'],
 ['保留の写真も見る','Include photos awaiting review','Inclure les photos en attente','Zurückgestellte Fotos anzeigen'],
 ['カテゴリ','Categories','Catégories','Kategorien'],
 ['この条件に合う写真・動画はありません。','No photos or videos match these filters.','Aucune photo ni vidéo ne correspond à ces filtres.','Keine Fotos oder Videos für diese Filter.'],
 ['すべて表示する','Show all','Tout afficher','Alle anzeigen'],
 ['アルバムを読み込めませんでした。ローカルサーバーからこのページを開いて、もう一度お試しください。','Could not load the album. Open this page through the local server and try again.',"Impossible de charger l’album. Ouvrez cette page depuis le serveur local et réessayez.",'Das Album konnte nicht geladen werden. Öffnen Sie die Seite über den lokalen Server und versuchen Sie es erneut.'],
 ['トップへ戻る','Back to top','Retour en haut','Nach oben'],
 ['旅の一枚','A travel memory','Un souvenir de voyage','Eine Reiseerinnerung'],
 ['拡大表示を閉じる','Close viewer','Fermer la vue agrandie','Großansicht schließen'],
 ['閉じる','Close','Fermer','Schließen'],
 ['前の写真・動画','Previous photo / video','Photo / vidéo précédente','Vorheriges Foto / Video'],
 ['次の写真・動画','Next photo / video','Photo / vidéo suivante','Nächstes Foto / Video'],
 ['写真・動画の情報','Photo / video information','Informations sur la photo / vidéo','Foto- / Videoinformationen'],
 ['すべて','All','Tout','Alle'],
 ['Party / 交流','Party','Fêtes et rencontres','Feiern und Begegnungen'],
 ['People / 人物','People','Personnes','Personen'],
 ['Group / 集合','Groups','Groupes','Gruppen'],
 ['Scenes / 風景','Scenery','Paysages','Landschaften'],
 ['Videos / 動画','Videos','Vidéos','Videos'],
 ['未分類','Uncategorized','Non classé','Nicht kategorisiert'],
 ['日付不明','Unknown date','Date inconnue','Datum unbekannt'],
 ['写真','Photo','Photo','Foto'],['動画','Video','Vidéo','Video'],
 ['写真を表示できません','Photo unavailable','Photo indisponible','Foto nicht verfügbar'],
 ['すべての日付の一覧を表示','Show all dates','Afficher toutes les dates','Alle Daten anzeigen'],
 ['{date}を表示','Show {date}','Afficher le {date}','{date} anzeigen'],
 ['{date}、{counts}を見る','View {date}, {counts}','Voir le {date}, {counts}','{date}, {counts} ansehen'],
 ['この日の表示対象はありません','No items for this date','Aucun élément pour cette date','Keine Einträge für dieses Datum'],
 ['OTHER MEMORIES','OTHER MEMORIES','AUTRES SOUVENIRS','WEITERE ERINNERUNGEN'],
 ['JOURNAL','JOURNAL','CARNET','TAGEBUCH'],
 ['動画を再生','Play video','Lire la vidéo','Video abspielen'],
 ['写真を拡大','Enlarge photo','Agrandir la photo','Foto vergrößern'],
 ['保留','Awaiting review','En attente','Zurückgestellt'],
 ['A DAY TO REMEMBER','A DAY TO REMEMBER','UNE JOURNÉE MÉMORABLE','EIN UNVERGESSLICHER TAG'],
 ['人物・交流の写真から、旅をたどる。','Follow the journey through people and encounters.','Revivez le voyage à travers les rencontres.','Die Reise in Menschen und Begegnungen entdecken.'],
 ['すべての日付','All dates','Toutes les dates','Alle Daten'],
 ['（保留を含む）',' (including photos awaiting review)',' (photos en attente incluses)',' (einschließlich zurückgestellter Fotos)'],
 ['{date}のハイライト写真を拡大','Enlarge highlight from {date}','Agrandir le temps fort du {date}','Höhepunkt vom {date} vergrößern'],
 ['このブラウザーで動画を再生できません。ファイル形式や読み込み状態をご確認ください。','This browser could not play the video. Check the file format and loading status.','Ce navigateur ne peut pas lire la vidéo. Vérifiez le format et le chargement.','Das Video kann nicht abgespielt werden. Prüfen Sie Dateiformat und Ladezustand.'],
 ['写真を読み込めませんでした。','Could not load the photo.','Impossible de charger la photo.','Das Foto konnte nicht geladen werden.'],
 [' · 選別保留',' · Awaiting selection review',' · Sélection en attente',' · Auswahl zurückgestellt'],
 [' / 類似写真の候補あり',' / Similar photos available',' / Photos similaires disponibles',' / Ähnliche Fotos vorhanden'],
 ['アルバムの読み込みを確認してください','Please check album loading',"Veuillez vérifier le chargement de l’album",'Bitte prüfen Sie das Laden des Albums'],
 ['写真 {p}枚 · 動画 {v}本','{p} photos · {v} videos','{p} photos · {v} vidéos','{p} Fotos · {v} Videos'],
 ['{p} PHOTOS / {v} VIDEOS','{p} PHOTOS / {v} VIDEOS','{p} PHOTOS / {v} VIDÉOS','{p} FOTOS / {v} VIDEOS'],
 ['表紙：海を望む石畳のテラスを歩く人物','Cover: a person walking on a stone terrace overlooking the sea','Couverture : une personne sur une terrasse pavée face à la mer','Titelbild: eine Person auf einer Steinterrasse mit Meerblick'],
 ['撮影日時','Capture time','Date de prise de vue','Aufnahmezeit'],
 ['日時情報源','Date source','Source de la date','Datumsquelle'],
 ['EXIF撮影日時','EXIF capture time','Date EXIF','EXIF-Aufnahmezeit'],
 ['動画作成日時','Video creation time','Date de création vidéo','Video-Erstellungszeit'],
 ['ファイル名から推定','Estimated from filename','Estimée depuis le nom du fichier','Aus Dateinamen geschätzt'],
 ['記録された日時','Recorded date','Date enregistrée','Gespeichertes Datum']
 ];
 rows.push(['EUROPE JOURNEY','EUROPE JOURNEY','VOYAGE EN EUROPE','EUROPAREISE'],['フランス、ドイツ、ベルギー。人との出会いと、忘れられない旅の時間を楽しむ写真・動画アルバム。','A photo and video album of encounters and unforgettable moments in France, Germany and Belgium.','Un album photo et vidéo de rencontres et de moments inoubliables en France, en Allemagne et en Belgique.','Ein Foto- und Videoalbum mit Begegnungen und unvergesslichen Momenten in Frankreich, Deutschland und Belgien.']);
 rows.push(
 ['写真 {p}枚','{p} photos','{p} photos','{p} Fotos'],
 ['{p} PHOTOS','{p} PHOTOS','{p} PHOTOS','{p} FOTOS'],
 ['写真で、旅の日々をゆっくりたどります。','Take your time exploring the journey in photos.','Parcourez tranquillement le voyage en photos.','Die Reise in Fotos in Ruhe wiederentdecken.'],
 ['この条件に合う写真はありません。','No photos match these filters.','Aucune photo ne correspond à ces filtres.','Keine Fotos für diese Filter.'],
 ['前の写真','Previous photo','Photo précédente','Vorheriges Foto'],
 ['次の写真','Next photo','Photo suivante','Nächstes Foto'],
 ['写真の情報','Photo information','Informations sur la photo','Fotoinformationen'],
 ['フランス、ドイツ、ベルギー。人との出会いと、忘れられない旅の時間を楽しむ写真アルバム。','A photo album of encounters and unforgettable moments in France, Germany and Belgium.','Un album photo de rencontres et de moments inoubliables en France, en Allemagne et en Belgique.','Ein Fotoalbum mit Begegnungen und unvergesslichen Momenten in Frankreich, Deutschland und Belgien.']
 );
 const langs=['ja','en','fr','de'], locales={ja:'ja-JP',en:'en-GB',fr:'fr-FR',de:'de-DE'};
 const dict=Object.fromEntries(rows.map(row=>[row[0],row]));
 let language='ja';try{const saved=localStorage.getItem('album-language');if(langs.includes(saved))language=saved;}catch{}
 const t=(key,vars={})=>{let value=dict[key]?.[langs.indexOf(language)]??key;for(const [k,v]of Object.entries(vars))value=value.replaceAll('{'+k+'}',v);return value;};
 const jaLabels={'FRANCE · GERMANY · BELGIUM':'フランス · ドイツ · ベルギー','FRANCE / GERMANY / BELGIUM':'フランス / ドイツ / ベルギー','AUG 27 — SEP 10, 2026':'2026年8月27日 — 9月10日','15 DAYS · 3 COUNTRIES':'15日間 · 3か国','THE MOMENTS WE SHARE':'ともに過ごした時間','FAVORITE MEMORIES':'心に残る思い出','FOLLOW THE JOURNEY':'旅の日々をたどる','A DAY TO REMEMBER':'忘れられない一日','JOURNAL':'旅の記録','OTHER MEMORIES':'その他の思い出'};
 for(const [key,value]of Object.entries(jaLabels))dict[key][0]=value;
 dict.Language=['言語','Language','Langue','Sprache'];
 const bound=[];
 const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
 for(let node;node=walker.nextNode();){const key=node.textContent.trim();if(dict[key])bound.push({node,key,space:node.textContent.match(/^\s*/)[0]});}
 document.querySelectorAll('[aria-label],meta[name="description"]').forEach(node=>{for(const attr of ['aria-label','content']){const key=node.getAttribute(attr);if(dict[key])bound.push({node,key,attr});}});
 function apply(){document.documentElement.lang=language;for(const b of bound){if(b.attr)b.node.setAttribute(b.attr,t(b.key));else b.node.textContent=b.space+t(b.key);}document.querySelectorAll('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang===language)));}
 function setLanguage(value){if(!langs.includes(value))return;language=value;try{localStorage.setItem('album-language',value);}catch{}apply();window.dispatchEvent(new Event('albumlanguagechange'));}
 document.querySelectorAll('[data-lang]').forEach(b=>b.addEventListener('click',()=>setLanguage(b.dataset.lang)));
 apply();
 return {t,setLanguage,get language(){return language;},get locale(){return locales[language];},rows};
})();




