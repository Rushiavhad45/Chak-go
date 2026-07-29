/* Chak & Go — content shared by every static page */
window.CG = (function () {
  const WHATSAPP = "917977910943";
  const EMAIL = "chakandgo@gmail.com";
  const INSTAGRAM = "https://www.instagram.com/chakandgo";
  const PRICE = 275;

  const PRODUCTS = [
    {
      slug: "holy-fudge-energy-bar",
      flavour: "Holy Fudge",
      line: "Energy Bar",
      name: "Holy Fudge Energy Bar",
      tagline: "Rich and chocolatey.",
      color: "#6E1420", colorDeep: "#4E0C15", body: "#560712", on: "#FBEEE0",
      image: "images/product-holy-fudge-energy-bar.png",
      thumb: "images/thumb-holy-fudge-energy-bar.jpg",
      desc: "A soft date bar with walnuts, almonds and real dark chocolate.",
      long: [
        "A chewy date base with walnuts, almonds and seeds, finished with real dark chocolate. Eight ingredients and nothing else.",
        "Made in small batches in our kitchen and pressed into a 40g bar that is easy to carry."
      ],
      ingredients: ["Dates","Walnuts","Almonds","Pumpkin seeds","Sunflower seeds","Poppy seeds","Desi ghee","Dark chocolate"],
      addedSugar: "4g",
      facts: [ ["40g","per bar"], ["4g","added sugar"], ["8","ingredients"] ],
      note: "The only added sugar is from the dark chocolate."
    },
    {
      slug: "coconut-crunch-energy-bar",
      flavour: "Coconut Crunch",
      line: "Energy Bar",
      name: "Coconut Crunch Energy Bar",
      tagline: "Crunchy and filling.",
      color: "#0E6FBE", colorDeep: "#0A4E86", body: "#0479D3", on: "#EAF4FF",
      image: "images/product-coconut-crunch-energy-bar.png",
      thumb: "images/thumb-coconut-crunch-energy-bar.jpg",
      desc: "Toasted coconut, almonds and dates in a bar that keeps you full.",
      long: [
        "Coconut and almonds over a date base, with a real crunch. There is no added sugar, since the dates do the sweetening.",
        "It has 4g of protein and no trans fat. This is the one we keep in the gym bag."
      ],
      ingredients: ["Dates","Almonds","Cashews","Desiccated coconut","Pumpkin seeds","Sunflower seeds","Desi ghee"],
      addedSugar: "0g",
      facts: [ ["40g","per bar"], ["0g","added sugar"], ["4g","protein"] ],
      note: "No added sugar and no trans fat. Just real food."
    },
    {
      slug: "holy-fudge-date-bites",
      flavour: "Holy Fudge",
      line: "Date Bites",
      name: "Holy Fudge Date Bites",
      tagline: "Two-bite chocolate fudge.",
      color: "#6E1420", colorDeep: "#4E0C15", body: "#560712", on: "#FBEEE0",
      image: "images/product-holy-fudge-date-bites.png",
      thumb: "images/thumb-holy-fudge-date-bites.jpg",
      desc: "Bite-size chocolate fudge made with dates and nuts.",
      long: [
        "The same Holy Fudge recipe, rolled into two-bite pieces. Same eight ingredients and the same dark chocolate.",
        "Good for a jar on your desk, or as a box you gift instead of sweets."
      ],
      ingredients: ["Dates","Walnuts","Almonds","Pumpkin seeds","Sunflower seeds","Poppy seeds","Desi ghee","Dark chocolate"],
      addedSugar: "4g",
      facts: [ ["Bite","size"], ["4g","added sugar"], ["8","ingredients"] ],
      note: "The only added sugar is from the dark chocolate."
    },
    {
      slug: "coconut-crunch-date-bites",
      flavour: "Coconut Crunch",
      line: "Date Bites",
      name: "Coconut Crunch Date Bites",
      tagline: "Coconut and date, rolled small.",
      color: "#0E6FBE", colorDeep: "#0A4E86", body: "#0479D3", on: "#EAF4FF",
      image: "images/product-coconut-crunch-date-bites.png",
      thumb: "images/thumb-coconut-crunch-date-bites.jpg",
      desc: "Bite-size coconut and date, rolled by hand.",
      long: [
        "Coconut Crunch in a smaller, poppable shape. Dates, almonds, cashews and coconut, rolled by hand.",
        "No added sugar and no trans fat. An easy snack for any time of day."
      ],
      ingredients: ["Dates","Almonds","Cashews","Desiccated coconut","Pumpkin seeds","Sunflower seeds","Desi ghee"],
      addedSugar: "0g",
      facts: [ ["Bite","size"], ["0g","added sugar"], ["7","ingredients"] ],
      note: "No added sugar. The dates do all the sweetening."
    }
  ];

  const TESTIMONIALS = [
    { q: "Really tasty and it doesn't feel heavy. I keep a pack in my bag for work.", by: "Ritika Malhotra", meta: "Mumbai" },
    { q: "The coconut one is my favourite. Good after the gym and it actually fills me up.", by: "Karan Shetty", meta: "Bengaluru" },
    { q: "Sent a box to my in-laws instead of sweets. They loved it and asked for more.", by: "Sneha & Aakash", meta: "Delhi" },
    { q: "Clean ingredients and it tastes fresh. You can tell it is homemade.", by: "Dr. Meera Iyer", meta: "Pune" },
    { q: "My kids think it is a treat and I'm glad they are eating dates and nuts.", by: "Priya Nair", meta: "Hyderabad" },
    { q: "Not too sweet and it doesn't melt in my bag. I order every month now.", by: "Farhan Qureshi", meta: "Kolkata" }
  ];

  const FAQS = [
    { q: "What's actually in these bites?",
      a: `<p>Just dates, nuts, seeds and a very small amount of ghee. That is the base of everything we make.</p>
          <ul><li>No artificial sweeteners</li><li>No preservatives</li><li>No lab-made ingredients</li></ul>` },
    { q: "Is there added sugar?",
      a: `<ul><li><span class="hl">Coconut Crunch</span> has zero added sugar.</li>
             <li><span class="hl">Holy Fudge</span> has 4g of added sugar, and it only comes from the dark chocolate.</li></ul>
          <p>Nothing else is added.</p>` },
    { q: "Any preservatives or artificial flavours?",
      a: `<p>No. The dates act as a natural preservative, so we don't need to add anything.</p>` },
    { q: "Is it actually healthy, or just \u201chealthy-ish\u201d?",
      a: `<p>It is real food with a short ingredient list and nothing refined. That is the whole claim.</p>` },
    { q: "Can kids eat this?",
      a: `<p>Yes. It is real food with no junk, no artificial colours and no refined sugar. Most kids can't tell the difference from candy.</p>` },
    { q: "Are these homemade?",
      a: `<p>Yes. Every bite is made in our home kitchen. No factory and no manufacturing unit. Real ingredients and real hands.</p>` },
    { q: "How much ghee is in one bite?",
      a: `<p>Less than 1 ml per bite. That is about 5 ml of desi ghee for a batch of 20, just enough to hold everything together.</p>` },
    { q: "How long do these last, and do I refrigerate?",
      a: `<p>Best before 3 months from the packaging date.</p>
          <ul><li><span class="hl">Winter</span>: no fridge needed.</li>
              <li><span class="hl">Summer</span>: keep them chilled. They taste better cold anyway.</li></ul>` },
    { q: "Can I order in bulk, for gifting or corporate?",
      a: `<p>Yes. Message us on WhatsApp or DM us on Instagram. We offer custom packaging for gifting and corporate orders.</p>` }
  ];

  function waLink(text){ return "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(text); }
  function orderText(p, qty){
    qty = qty || 1;
    return "Hi Chak & Go! \ud83c\udf31\nI'd like to order:\n\u2022 " + qty + " \u00d7 " + p.name + " (Pack of 5, \u20b9" + PRICE + ")\n\nName:\nDelivery address:\nPin code:";
  }
  function getProduct(slug){ return PRODUCTS.find(p => p.slug === slug); }

  return { WHATSAPP, EMAIL, INSTAGRAM, PRICE, PRODUCTS, TESTIMONIALS, FAQS, waLink, orderText, getProduct };
})();
