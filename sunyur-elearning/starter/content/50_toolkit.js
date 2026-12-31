/* STARTER: two sample grammar cards.
   The first course has 47 of them, explained in three languages: node tools/shape.js in its folder lists their names. Copy the ones this
   course needs, then write new example sentences from the new student's world. */

/* key, u (the week), title, body (** = bold), ex [label, sentence: no brackets or arrows, it is read aloud], tip */
SY.toolkit.push(
  { key: 'routines', u: 1,
    title: L('Every day: the simple present', 'كل يوم: المضارع البسيط', '每天：一般现在时'),
    body: L('Use the **simple present** for things you do again and again. With **he**, **she** and **it**, add **s** to the verb. For "no", use **don\'t** or **doesn\'t**.',
      'استخدم **المضارع البسيط** للأشياء التي تفعلها مرة بعد مرة. مع **he** و **she** و **it** أضف **s** إلى الفعل. وللنفي استخدم **don\'t** أو **doesn\'t**.',
      '反复做的事情用**一般现在时**。主语是 **he**、**she**、**it** 时，动词后加 **s**。表示否定用 **don\'t** 或 **doesn\'t**。'),
    ex: [['I / you / we / they', 'We wake up at six.'], ['he / she / it', 'She wakes up before the sun.'], ['no', 'He doesn\'t burn the bread.'], ['question', 'Do you live on a boat?']],
    tip: L('After doesn\'t the verb has no s: She doesn\'t drink tea.', 'بعد doesn\'t لا نضيف s إلى الفعل: ‏She doesn\'t drink tea.', 'doesn\'t 后面的动词不加 s：She doesn\'t drink tea.') },
  { key: 'thereis', u: 1,
    title: L('What is in the place? there is, there are', 'ماذا يوجد في المكان؟ there is و there are', '那里有什么？there is、there are'),
    body: L('Use **there is** for one thing and **there are** for more than one. Then say where: **next to**, **behind**, **under**, **on** or **in**.',
      'استخدم **there is** لشيء واحد و **there are** لأكثر من شيء. ثم قل أين: **next to** (بجانب) و **behind** (خلف) و **under** (تحت) و **on** (على) و **in** (في).',
      '一个东西用 **there is**，多个用 **there are**。然后说明位置：**next to**（旁边）、**behind**（后面）、**under**（下面）、**on**（上面）、**in**（里面）。'),
    ex: [['one', 'There is a lighthouse next to the harbour.'], ['more than one', 'There are three turtles under the boat.'], ['no', 'There isn\'t a beach here.'], ['question', 'Are there any fish in the water?']],
    tip: L('Look at the first thing in your list: There is a map and two pens.', 'انظر إلى أول شيء في القائمة: ‏There is a map and two pens.', '看列表里的第一个东西：There is a map and two pens.') }
);
