const menuItems = [
  {
    category: "Bagels",
    description: "Served with your choice of spread - (v)",
    price: 3,
    variants: ["Plain", "Whole Wheat", "Sesame", "Everything", "Cinnamon Raisin"],
    addOns: [
      { name: "Vegan Cream Cheese", price: 3 },
      { name: "Scallion cream cheese | Tofu cream cheese (v)", price: 2.5 },
      { name: "Plain cream cheese", price: 2 },
      { name: "Butter, Peanut butter or Jam", price: 1.25 }
    ]
  },
  {
    category: "The Traveler Sandwich",
    description: "Two eggs and your choice of cheese (Sub eggs for avocado +$1)",
    price: 6.50,
    options:[ 
      {
        Bread: {
          base: ["Bagel (v)", "Ciabatta (v)", "Croissant", "Whole wheat toast", "Gluten-free bread (v) +$3"],
        },
        Cheese: {
          base: ["Cheddar", "Swiss", "Provolone", "Pepperjack", "Vegan cheese +$1", "Mozzarella +$1"]
        },
        Proteins: {
          base: [ "Bacon", "Ham", "Turkey" ],
          price: 3.50
        },
        Veggies: {
          base: ["Alfalfa Sprouts", "Roasted Red Peppers", "Spinach", "Onion", "Tomato", "Pickled Red Onions", "Avocado +$3"],
          price: .75,
        },
        Condiments: {
          base: [
            "Mayo", "Ketchup", "Red Cholula", "Green Cholula", "Sriracha", "Salt & Pepper", 
            "Chipotle Aioli + 50¢","Vegan Mayo +50¢", "Spicy Vegan Mayo +50¢", "Nomad Chimichurri +75¢", "Pesto +75¢",
            "Mike's Hot Honey +$1"
          ],
        }
      }
    ]    
  },
  {
    category: "Signature Dishes",
    items: [
      {
        name: "Eggscape from NY",
        price: 16.50,
        description: "Two eggs, rosemary parmesan hashbrowns, ham, assorted fruits, and wheat toast platter",
        modifiers: [
          { name: "Sub bacon", price: 1 },
          { name: "Sub turkey", price: 1 },
          { name: "Sub avocado", price: 1 },
          { name: "Add bacon", price: 2 },
          { name: "Add avocado", price: 2 },
          { name: "Add turkey", price: 2 },
        ]
      },
      {
        name: "Cheddar Smashbrowns",
        price: 16,
        description: "Two over-easy eggs smashed between cheddar, bacon jam hashbrowns on sriracha topped with scallions"
      },
      {
        name: "Sol Tacos",
        price: 10.50,
        description: "Two tortillas, eggs, pico de gallo, avocado, cheddar",
        modifiers: [
          { name: "Bacon", price: 3.50 },
          { name: "Ham", price: 3 },
          { name: "Turkey", price: 3 }
        ]
      },
      {
        name: "Loaded Avocado Toast (v)",
        price: 12.50,
        description: "Smashed avocado on thick cut multigrain toast topped with pico de gallo and sprouts ",
        modifiers: [
          { name: "Egg", price: 3 },
          { name: "Sub gluten-free bread", price: 3 }
        ]
      },
    ]
  },
  {
    category: "Sandwiches",
    items: [
      {
        name: "The Launchpad",
        price: 14.50,
        description: "Oven roasted turkey with chipotle aioli, cheddar, red onions, spinach, tomato on a toasted ciabatta served with a salad"
      },
      {
        name: "The Runway",
        price: 15,
        description: "Oven roasted turkey with pesto, olive oil, mozzarella, spinach, red onions, roasted red peppers on toasted ciabatta served with a salad"
      },
      {
        name: "Layover",
        price: 15.50,
        description: "Our famouse 6-cheese grilled cheese with Asiago, Fontina, Cheddar, Swiss, Mozzarella on a rosemary parmesean crusted whole wheat bread served with a salad"
      },
      {
        name: "First Class",
        price: 16.5,
        description: "A quater pound of medium rare roast beef, tomatoes, alfalfa sprouts, mozzarella. with a drizzle of truffle glaze, olive oil on a toasted baguette served with a salad"
      },
      {
        name: "Take It Caprese",
        price: 14.5,
        description: "Vine ripened tomatoes, basil, spinach, mozzarella, balsamic glaze, olive oil on toasted baguette served with a salad",
      },
      {
        name: "Chimi Chimi Yaw",
        price: 16.5,
        description: "114 grams of medium rare roast beef, house made chimichurri, pickled red onions and provolone cheese on a toasted ciabatta served with a salad",
      }
    ]
  },
  {
    category: "Sandwich Add-Ons",
    items: [
      { price: 0,    base: ["Mayo", "Ketchup", "Red Cholula", "Green Cholula", "Sriracha", "Salt & Pepper"] },
      { price: 0.5,  base: ["Chipotle Aioli", "Vegan Mayo", "Spicy Vegan Mayo"] },
      { price: 0.75, base: ["Spinach", "Tomato", "Red Onions", "Alfalfa Sprouts", "Pickled Red Onions", "Roasted Red Peppers", "Nomad Chimichurri", "Pesto"] },
      { price: 1,    base: ["Mike's Hot Honey"] },
      { price: 3,    base: ["Avocado"] },
      { price: 3.5,  base: ["Bacon", "Turkey", "Ham"] },
    ]
  },
  {
    category: "Sides",
    items: [
      { name: "Greek yogurt, berries & honey", 
        price: 7 },
      { 
        name: "Rosemary parmesan hashbrown", 
        variants: ["Vegan (v)"],
        price: 7 
      },
      { 
        name: "Vegan rosemary hashbrown", 
        variants: ["Vegan (v)"],
        price: 7 
      },
      { name: "Seasoned avocado half", 
        price: 3.50
      },
      { name: "Side of bacon", 
        price: 5 
      },
      { name: "Two Eggs", 
        price: 3
      },
      {
        name: "Two slices of toast",
        price: 2,
      }
    ]
  }
];

export default menuItems