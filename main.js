// Search functionality
document.getElementById('search-btn').addEventListener('click', function() {
	const query = document.getElementById('search-input').value.trim().toLowerCase();
	renderSearchResults(query);
});

document.getElementById('search-input').addEventListener('keyup', function(event) {
	if (event.key === 'Enter') {
		const query = event.target.value.trim().toLowerCase();
		renderSearchResults(query);
	}
});

// Login button functionality
document.getElementById('login-btn').addEventListener('click', function() {
	alert('Login functionality not implemented yet.');
});

// New: render search results into #recipe-grid (searches both recipes and foreignFoods)
function renderSearchResults(query) {
	const grid = document.getElementById('recipe-grid');
	grid.innerHTML = ''; // clear previous results

	if (!query) {
		// Optionally: show nothing when empty query
		const note = document.createElement('p');
		note.textContent = 'Type a cuisine, category or recipe name to search (e.g. "indian").';
		grid.appendChild(note);
		return;
	}

	const results = [];

	// 1) If query matches a cuisine key (e.g., "indian"), include all foreignFoods[cuisine]
	Object.keys(foreignFoods).forEach(cuisine => {
		if (cuisine.includes(query) || query.includes(cuisine)) {
			foreignFoods[cuisine].forEach(item => results.push(item));
		}
	});

	// 2) Search inside foreignFoods titles/descriptions for matches
	Object.values(foreignFoods).flat().forEach(item => {
		const title = (item.title || '').toLowerCase();
		const desc = (item.desc || '').toLowerCase();
		if (title.includes(query) || desc.includes(query)) {
			if (!results.includes(item)) {
				results.push(item);
			}
		}
	});

	// 3) Search across recipe categories (breakfast, lunch, dinner, desserts)
	Object.keys(recipes).forEach(category => {
		// if user typed a category name explicitly, include whole category
		if (category.includes(query) || query.includes(category)) {
			recipes[category].forEach(r => results.push(r));
		}
		recipes[category].forEach(r => {
			const title = (r.title || '').toLowerCase();
			const desc = (r.desc || '').toLowerCase();
			if ((title.includes(query) || desc.includes(query)) && !results.includes(r)) {
				results.push(r);
			}
		});
	});

	// Show message when no matches
	if (results.length === 0) {
		const no = document.createElement('p');
		no.textContent = 'No recipes found.';
		grid.appendChild(no);
		return;
	}

	// Helper: create a card for each result and wire interactions
	results.forEach(item => {
		const card = document.createElement('div');
		card.className = 'recipe-card';

		const img = document.createElement('img');
		img.src = encodeURI(item.img || '');
		img.alt = item.title || 'Recipe';
		img.style.cursor = 'pointer';
		img.addEventListener('click', function() {
			// existing openRecipeModal expects a JSON string; pass stringified object
			openRecipeModal(JSON.stringify(item));
		});

		const h3 = document.createElement('h3');
		h3.textContent = item.title || '';

		const p = document.createElement('p');
		p.textContent = item.desc || '';

		const btn = document.createElement('button');
		btn.className = 'view-recipe-btn';
		btn.textContent = 'View Recipe';
		btn.addEventListener('click', function(e) {
			e.stopPropagation();
			// existing toggleRecipeDetails expects JSON string as second param
			toggleRecipeDetails(card, JSON.stringify(item));
		});

		card.appendChild(img);
		card.appendChild(h3);
		card.appendChild(p);
		card.appendChild(btn);
		grid.appendChild(card);
	});

	// Scroll to the recipe grid to show the results
	const headerHeight = document.querySelector('header').offsetHeight;
	const targetPosition = grid.offsetTop - headerHeight;
	window.scrollTo({
		top: targetPosition,
		behavior: 'smooth'
	});
}

// Foreign foods data
const foreignFoods = {
    japanese: [
        { img: "sushi.png.jpeg", title: "Sushi", desc: "Vinegared rice rolled with fresh raw fish and vegetables.", ingredients: ["Rice", "Fish", "Vegetables", "Vinegar"], instructions: ["Cook rice.", "Slice fish.", "Roll with veggies.", "Serve."] },
        { img: "ramen.png.jpeg", title: "Ramen", desc: "Japanese noodle soup with broth, meat, and toppings.", ingredients: ["Noodles", "Broth", "Meat", "Eggs"], instructions: ["Cook noodles.", "Heat broth.", "Add toppings.", "Serve hot."] },
        { img: "tempura.png.jpeg", title: "Tempura", desc: "Lightly battered and fried seafood and vegetables.", ingredients: ["Seafood", "Vegetables", "Flour", "Oil"], instructions: ["Mix batter.", "Dip items.", "Fry until crispy."] },
        { img: "salmon sashimi.jpeg", title: " Salmon Sashimi", desc: "Thinly sliced raw fish.", ingredients: ["Salmon", "Soy sauce"], instructions: ["Slice salmon.", "Serve with sauce."] },
        { img: "yakitori.jpeg", title: "Yakitori", desc: "Grilled skewered chicken seasoned with sauce or salt.", ingredients: ["Chicken", "Sauce", "Skewers"], instructions: ["Skewer chicken.", "Grill.", "Brush with sauce."] },
        { img: "udon.png.jpeg", title: "Udon", desc: "Thick, chewy wheat noodles served in soup or stir-fried.", ingredients: ["Udon noodles", "Broth", "Vegetables"], instructions: ["Cook noodles.", "Add to broth.", "Top with veggies."] },
        { img: "gyudon.png.jpeg", title: "Gyudon", desc: "Rice bowl topped with simmered beef and onions.", ingredients: ["Rice", "Beef", "Onions", "Sauce"], instructions: ["Cook rice.", "Simmer beef.", "Serve over rice."] },
        { img: "download (13).jpg", title: "Teriyaki", desc: "Grilled meat glazed with sweet soy sauce.", ingredients: ["Meat", "Soy sauce", "Sugar"], instructions: ["Marinate meat.", "Grill.", "Glaze with sauce."] }
    ],
    spanish: [
        { img: "images (1).jpg", title: "Paella", desc: "Rice dish with seafood and saffron.", ingredients: ["Rice", "Seafood", "Saffron", "Vegetables"], instructions: ["Sauté veggies.", "Add rice and saffron.", "Cook with seafood."] },
        { img: "images (2).jpg", title: "Tapas", desc: "Small plates of various dishes.", ingredients: ["Various ingredients"], instructions: ["Prepare small portions.", "Serve on plates."] },
        { img: "download (14).jpg", title: "Gazpacho", desc: "Cold tomato soup.", ingredients: ["Tomatoes", "Bread", "Oil", "Garlic"], instructions: ["Blend ingredients.", "Chill.", "Serve cold."] },
        { img: "download (15).jpg", title: "Churros", desc: "Fried dough pastry with chocolate.", ingredients: ["Flour", "Water", "Oil", "Chocolate"], instructions: ["Make dough.", "Fry.", "Dip in chocolate."] },
        { img: "download (16).jpg", title: "Patatas Bravas", desc: "Spicy potatoes with sauce.", ingredients: ["Potatoes", "Sauce", "Oil"], instructions: ["Fry potatoes.", "Top with sauce."] },
        { img: "download (17).jpg", title: "Tortilla Española", desc: "Potato omelette.", ingredients: ["Potatoes", "Eggs", "Oil"], instructions: ["Fry potatoes.", "Add eggs.", "Cook and flip."] },
        { img: "download (18).jpg", title: "Sangria", desc: "Red wine punch with fruit.", ingredients: ["Wine", "Fruit", "Sugar"], instructions: ["Mix ingredients.", "Chill.", "Serve."] },
        { img: "download (19).jpg", title: "Jamón", desc: "Cured ham.", ingredients: ["Ham"], instructions: ["Slice and serve."] }
    ],
    korean: [
        { img: "download (20).jpg", title: "Kimchi", desc: "Fermented cabbage with spices.", ingredients: ["Cabbage", "Spices", "Salt"], instructions: ["Chop cabbage.", "Mix with spices.", "Ferment."] },
        { img: "download (8).jpg", title: "Bibimbap", desc: "Rice with mixed vegetables and meat.", ingredients: ["Rice", "Vegetables", "Meat", "Egg"], instructions: ["Cook rice.", "Stir-fry veggies.", "Top with egg."] },
        { img: "download (21).jpg", title: "Bulgogi", desc: "Marinated grilled beef.", ingredients: ["Beef", "Soy sauce", "Garlic"], instructions: ["Marinate beef.", "Grill."] },
        { img: "download (22).jpg", title: "Kimbap", desc: "Seaweed rice rolls.", ingredients: ["Rice", "Seaweed", "Vegetables"], instructions: ["Roll rice in seaweed.", "Add fillings."] },
        { img: "download (23).jpg", title: "Samgyetang", desc: "Ginseng chicken soup.", ingredients: ["Chicken", "Ginseng", "Rice"], instructions: ["Stuff chicken.", "Simmer."] },
        { img: "download (24).jpg", title: "Tteokbokki", desc: "Spicy rice cakes.", ingredients: ["Rice cakes", "Sauce"], instructions: ["Cook cakes.", "Add sauce."] },
        { img: "download (26).jpg", title: "Japchae", desc: "Stir-fried glass noodles.", ingredients: ["Noodles", "Vegetables", "Soy sauce"], instructions: ["Cook noodles.", "Stir-fry with veggies."] },
        { img: "download (27).jpg", title: "Mandu", desc: "Dumplings.", ingredients: ["Dough", "Filling"], instructions: ["Fill dough.", "Steam or fry."] }
    ],
    chinese: [
        { img: "download (28).jpg", title: "Dim Sum", desc: "Small steamed or fried dumplings.", ingredients: ["Dough", "Filling"], instructions: ["Fill dumplings.", "Steam."] },
        { img: "download (29).jpg", title: "Peking Duck", desc: "Roast duck with pancakes.", ingredients: ["Duck", "Pancakes"], instructions: ["Roast duck.", "Serve with pancakes."] },
        { img: "download (30).jpg", title: "Kung Pao Chicken", desc: "Spicy chicken with peanuts.", ingredients: ["Chicken", "Peanuts", "Sauce"], instructions: ["Stir-fry chicken.", "Add peanuts and sauce."] },
        { img: "download (31).jpg", title: "Spring Rolls", desc: "Crispy rolls with vegetables.", ingredients: ["Vegetables", "Wrapper"], instructions: ["Roll veggies.", "Fry."] },
        { img: "download (32).jpg", title: "Fried Rice", desc: "Rice stir-fried with vegetables and meat.", ingredients: ["Rice", "Vegetables", "Meat"], instructions: ["Stir-fry ingredients."] },
        { img: "download (33).jpg", title: "Wonton Soup", desc: "Dumplings in broth.", ingredients: ["Dumplings", "Broth"], instructions: ["Cook dumplings.", "Add to broth."] },
        { img: "download (35).jpg", title: "Mapo Tofu", desc: "Spicy tofu with meat sauce.", ingredients: ["Tofu", "Meat", "Sauce"], instructions: ["Cook tofu.", "Add sauce."] },
        { img: "download (35).jpg", title: "Chow Mein", desc: "Stir-fried noodles.", ingredients: ["Noodles", "Vegetables"], instructions: ["Stir-fry noodles."] }
    ],
    italian: [
        { img: "download (36).jpg", title: "Pizza Margherita", desc: "Tomato, mozzarella, and basil pizza.", ingredients: ["Dough", "Tomato", "Cheese"], instructions: ["Top dough.", "Bake."] },
        { img: "download (37).jpg", title: "Pasta Carbonara", desc: "Creamy pasta with bacon and eggs.", ingredients: ["Pasta", "Bacon", "Eggs"], instructions: ["Cook pasta.", "Mix with sauce."] },
        { img: "risotto.png", title: "Risotto", desc: "Creamy rice dish with mushrooms.", ingredients: ["Rice", "Mushrooms", "Broth"], instructions: ["Cook rice.", "Add broth gradually."] },
        { img: "download (39).jpg", title: "Gelato", desc: "Italian ice cream.", ingredients: ["Milk", "Sugar", "Flavor"], instructions: ["Mix and churn."] },
        { img: "download (40).jpg", title: "Osso Buco", desc: "Braised veal shanks.", ingredients: ["Veal", "Vegetables"], instructions: ["Braise meat."] },
        { img: "download (41).jpg", title: "Caprese Salad", desc: "Tomato, mozzarella, and basil salad.", ingredients: ["Tomato", "Cheese", "Basil"], instructions: ["Arrange ingredients."] },
        { img: "download (42).jpg", title: "Tiramisu", desc: "Coffee-flavored dessert.", ingredients: ["Ladyfingers", "Coffee", "Cream"], instructions: ["Layer ingredients."] },
        { img: "download (43).jpg", title: "Lasagna", desc: "Layered pasta with meat sauce.", ingredients: ["Pasta", "Meat", "Cheese"], instructions: ["Layer and bake."] }
   
    ],
    indian: [
        { img: "1.jpg.jpeg", title: "Chicken Tandoori", desc: "Spicy, marinated chicken roasted with smoky flavor.", ingredients: ["Chicken", "Yogurt", "Spices"], instructions: ["Marinate chicken.", "Roast."] },
        { img: "palakpaneer.png.jpeg", title: "Palak Paneer", desc: "Soft paneer with Spinach and cheese curry.", ingredients: ["Paneer", "Spinach", "Spices"], instructions: ["Cook spinach.", "Add paneer."] },
        { img: "sahipaneer.png.jpeg", title: "Sahi Paneer", desc: "Creamy, rich paneer curry made with tomatoes and cashews.", ingredients: ["Paneer", "Tomatoes", "Cashews"], instructions: ["Make sauce.", "Add paneer."] },
        { img: "butterchicken.png.jpeg", title: "Butter Chicken", desc: "Creamy, buttery tomato gravy with tender chicken with rice.", ingredients: ["Chicken", "Butter", "Tomatoes"], instructions: ["Cook chicken.", "Add gravy."] },
        { img: "chicken tikka.png.jpeg", title: "Chicken Tikka", desc: "Grilled, spiced bonelles chicken cubes.", ingredients: ["Chicken", "Spices"], instructions: ["Marinate.", "Grill."] },
        { img: "biriyani.png.jpeg", title: "Biriyani", desc: "Fragrant basmati rice cooked with spices and marinated Chicken.", ingredients: ["Rice", "Chicken", "Spices"], instructions: ["Cook rice.", "Layer with chicken."] },
        { img: "smokychicken.png.jpeg", title: "Smokey Chicken Rice", desc: "Aromatic rice mixed with smoky, seasoned chicken.", ingredients: ["Rice", "Chicken"], instructions: ["Cook rice.", "Mix with chicken."] },
        { img: "chickenwrap.png.jpeg", title: "Chicken Wrap", desc: "Spiced chicken rolled in flatbread with veggies and sauce.", ingredients: ["Chicken", "Bread", "Veggies"], instructions: ["Cook chicken.", "Wrap."] }
    ],
    thai: [
        { img: "download (44).jpg", title: "Pad Thai", desc: "Stir-fried noodles with shrimp and peanuts.", ingredients: ["Noodles", "Shrimp", "Peanuts"], instructions: ["Stir-fry ingredients."] },
        { img: "download (45).jpg", title: "Tom Yum", desc: "Spicy soup with lemongrass.", ingredients: ["Lemongrass", "Shrimp", "Chili"], instructions: ["Simmer broth."] },
        { img: "download (46).jpg", title: "Green Curry", desc: "Coconut curry with vegetables.", ingredients: ["Coconut milk", "Curry paste", "Veggies"], instructions: ["Cook curry."] },
        { img: "download (47).jpg", title: "Som Tum", desc: "Spicy papaya salad.", ingredients: ["Papaya", "Chili", "Lime"], instructions: ["Mix ingredients."] },
        { img: "download (48).jpg", title: "Massaman Curry", desc: "Mild curry with potatoes.", ingredients: ["Potatoes", "Curry paste"], instructions: ["Simmer."] },
        { img: "download (49).jpg", title: "Mango Sticky Rice", desc: "Sweet rice with mango.", ingredients: ["Rice", "Mango", "Coconut"], instructions: ["Cook rice.", "Serve with mango."] },
        { img: "download (50).jpg", title: "Satay", desc: "Grilled skewers with peanut sauce.", ingredients: ["Meat", "Peanut sauce"], instructions: ["Grill skewers."] },
        { img: "download (51).jpg", title: "Pad See Ew", desc: "Stir-fried noodles with soy sauce.", ingredients: ["Noodles", "Soy sauce"], instructions: ["Stir-fry."] }
    ]
};

// Recipes data
const recipes = {
    breakfast: [
        { img: "download (9).jpg", title: "Dosa", desc: "is a thin crispy South Indian crepe made from fermented rice and lentil batter.", ingredients: ["Rice-2 cups", "Urad Dal- 1/2 cup", "Fenugreek seeds(methi)- 1 tbsp", "water - as needed", "salt"], instructions: ["Soak rice and dal overnight.", "Grind into batter and ferment.", "Heat griddle and pour batter.", "Cook until crispy."] },
        { img: "download (10).jpg", title: "Veggie Omelette", desc: "Healthy and delicious morning meal.", ingredients: ["Eggs", "Bell peppers", "Onions", "Cheese", "Salt"], instructions: ["Whisk eggs with salt.", "Sauté veggies.", "Pour eggs over veggies.", "Top with cheese and fold."] },
        { img: "download (11).jpg", title: "Yogurt bowl ", desc: "A creamy mix of yogurt, fruits and nuts - light fresh and healthy.", ingredients: ["Yogurt", "Berries", "Granola", "Honey"], instructions: ["Layer yogurt in bowl.", "Add fruits and granola.", "Drizzle honey.", "Serve immediately."] },
        { img: "download (12).jpg", title: "Avocado Toast", desc: " Crispy toast topped with mashed avocado Simple, trendy, and nutritious breakfast.", ingredients: ["Bread", "Avocado", "Lemon", "Salt", "Pepper"], instructions: ["Toast bread.", "Mash avocado with lemon and salt.", "Spread on toast.", "Season with pepper."] },
        { img: "egg.png", title: "Scrambled Eggs", desc: "Fluffy eggs with herbs and cheese.", ingredients: ["Eggs", "Milk", "Cheese", "Herbs", "Butter"], instructions: ["Whisk eggs with milk.", "Melt butter in pan.", "Cook eggs stirring.", "Add cheese and herbs."] },
        { img: "smothii.png", title: "Smoothie Bowl", desc: "Healthy bowl of blended fruits topped with granola.", ingredients: ["Banana", "Berries", "Yogurt", "Granola"], instructions: ["Blend fruits and yogurt.", "Pour into bowl.", "Top with granola."] },
        { img: "waffel.png", title: "Belgian Waffles", desc: "Crispy and golden, perfect with whipped cream.", ingredients: ["Flour", "Eggs", "Milk", "Butter", "Sugar"], instructions: ["Mix dry ingredients.", "Add wet ingredients.", "Cook in waffle iron.", "Serve with toppings."] }
    ],
    lunch: [
        { img: "download (8).jpg", title: "Bibimba", desc: "Warm rice mixed with veggies, meat, egg and chili paste for a perfect balance of flavor.", ingredients: ["Rice", "Beef", "Vegetables", "Egg", "Gochujang"], instructions: ["Cook rice.", "Stir-fry beef and veggies.", "Fry egg.", "Mix all with gochujang."] },
        { img: "download (71).jpg", title: "Club Sandwich", desc: "Stacked with flavors and textures.", ingredients: ["Bread", "Turkey", "Bacon", "Lettuce", "Tomato", "Mayo"], instructions: ["Toast bread.", "Layer ingredients.", "Cut and serve."] },
        { img: "download (52).jpg", title: "Caesar Salad", desc: "Crisp greens with a tangy dressing.", ingredients: ["Lettuce", "Croutons", "Parmesan", "Caesar dressing"], instructions: ["Chop lettuce.", "Add croutons and cheese.", "Toss with dressing."] },
        { img: "chickenwrap.png.jpeg", title: "Chicken Wrap", desc: "Grilled chicken wrapped in a tortilla with veggies.", ingredients: ["Tortilla", "Chicken", "Lettuce", "Tomato", "Sauce"], instructions: ["Grill chicken.", "Wrap in tortilla with veggies.", "Add sauce."] },
        { img: "download (53).jpg", title: "Grilled Cheese Sandwich", desc: "Melted cheese between crispy bread slices.", ingredients: ["Bread", "Cheese", "Butter"], instructions: ["Butter bread.", "Add cheese.", "Grill until melted."] },
        { img: "download (54).jpg", title: "Quinoa Salad", desc: "Nutritious grains with fresh veggies and dressing.", ingredients: ["Quinoa", "Cucumber", "Tomato", "Feta", "Dressing"], instructions: ["Cook quinoa.", "Chop veggies.", "Mix all with dressing."] },
        { img: "download (55).jpg", title: "Turkey Burger", desc: "Juicy turkey patty on a bun with toppings.", ingredients: ["Turkey", "Bun", "Lettuce", "Tomato"], instructions: ["Form patties.", "Grill turkey.", "Assemble burger."] },
        { img: "download (56).jpg", title: "Pasta Primavera", desc: "Pasta with seasonal vegetables in a light sauce.", ingredients: ["Pasta", "Zucchini", "Carrots", "Cream", "Garlic"], instructions: ["Cook pasta.", "Sauté veggies.", "Add cream and garlic.", "Toss with pasta."] }
    ],
    dinner: [
        { img: "download (57).jpg", title: "Grilled Steak", desc: "Juicy and flavorful, perfect for dinner.", ingredients: ["Steak", "Salt", "Pepper", "Oil"], instructions: ["Season steak.", "Heat grill.", "Cook to desired doneness."] },
        { img: "download (58).jpg", title: "Spaghetti Bolognese", desc: "Classic Italian pasta with meat sauce.", ingredients: ["Pasta", "Ground beef", "Tomato sauce", "Onion", "Garlic"], instructions: ["Cook pasta.", "Brown beef with onion.", "Add sauce.", "Serve over pasta."] },
        { img: "download (59).jpg", title: "Roast Chicken", desc: "Herb-roasted chicken with vegetables.", ingredients: ["Chicken", "Herbs", "Potatoes", "Carrots"], instructions: ["Season chicken.", "Roast with veggies.", "Cook until done."] },
        { img: "download (60).jpg", title: "Baked Salmon", desc: "Flaky salmon with lemon and herbs.", ingredients: ["Salmon", "Lemon", "Herbs", "Oil"], instructions: ["Season salmon.", "Bake with lemon.", "Serve hot."] },
        { img: "download (62).jpg", title: "Beef Stir Fry", desc: "Tender beef with colorful vegetables in savory sauce.", ingredients: ["Beef", "Broccoli", "Bell peppers", "Soy sauce"], instructions: ["Slice beef.", "Stir-fry beef.", "Add veggies.", "Add sauce."] },
        { img: "download (63).jpg", title: "Chicken Curry", desc: "Spicy and aromatic curry with tender chicken.", ingredients: ["Chicken", "Curry powder", "Coconut milk", "Onion"], instructions: ["Brown chicken.", "Add spices.", "Simmer with milk."] },
        { img: "download (64).jpg", title: "Vegetable Lasagna", desc: "Layers of pasta, veggies, and cheese baked to perfection.", ingredients: ["Lasagna sheets", "Zucchini", "Spinach", "Cheese"], instructions: ["Layer ingredients.", "Bake until bubbly."] },
        { img: "download (65).jpg", title: "Grilled Pork Chops", desc: "Juicy pork chops seasoned and grilled.", ingredients: ["Pork chops", "Salt", "Pepper", "Oil"], instructions: ["Season chops.", "Grill until cooked."] }
    ],
    desserts: [
        { img: "images (3).jpg", title: "Chocolate Cake", desc: "Rich and decadent dessert for any occasion.", ingredients: ["Flour", "Cocoa", "Sugar", "Eggs", "Butter"], instructions: ["Mix dry ingredients.", "Add wet.", "Bake.", "Frost."] },
        { img: "download (66).jpg", title: "Vanilla  Ice Cream", desc: "Creamy homemade ice cream.", ingredients: ["Milk", "Cream", "Sugar", "Vanilla"], instructions: ["Mix ingredients.", "Churn.", "Freeze."] },
        { img: "Apple-pie.jpg", title: "Apple Pie", desc: "Warm pie with cinnamon-spiced apples.", ingredients: ["Apples", "Pie crust", "Cinnamon", "Sugar"], instructions: ["Fill crust with apples.", "Bake.", "Cool."] },
        { img: "download (67).jpg", title: "Chocolate Chip Cookies", desc: "Chewy cookies with chocolate chips.", ingredients: ["Flour", "Butter", "Sugar", "Chocolate chips"], instructions: ["Cream butter and sugar.", "Add flour.", "Fold in chips.", "Bake."] },
        { img: "download (42).jpg", title: "Tiramisu", desc: "Classic Italian dessert with coffee-soaked ladyfingers.", ingredients: ["Ladyfingers", "Mascarpone", "Coffee", "Cocoa"], instructions: ["Dip ladyfingers in coffee.", "Layer with cream.", "Dust with cocoa."] },
        { img: "download (68).jpg", title: "Cheesecake", desc: "Smooth and creamy cheesecake with graham cracker crust.", ingredients: ["Cream cheese", "Graham crackers", "Sugar", "Eggs"], instructions: ["Make crust.", "Mix filling.", "Bake.", "Chill."] },
        { img: "download (69).jpg", title: "Brownies", desc: "Fudgy chocolate brownies perfect for indulgence.", ingredients: ["Chocolate", "Butter", "Sugar", "Flour", "Eggs"], instructions: ["Melt chocolate.", "Mix ingredients.", "Bake.", "Cool."] },
        { img: "download (70).jpg", title: "Fruit Tart", desc: "Fresh fruits on a buttery pastry crust with custard.", ingredients: ["Pastry", "Custard", "Fruits"], instructions: ["Bake pastry.", "Fill with custard.", "Top with fruits."] }
    ]
};



// Smooth scrolling for navigation links
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        const targetSection = document.getElementById(targetId);
        const headerHeight = document.querySelector('header').offsetHeight;
        const targetPosition = targetSection.offsetTop - headerHeight;

        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    });
});

// Add some animation on scroll
window.addEventListener('scroll', function() {
    const elements = document.querySelectorAll('.category-card, .recipe-card, .foreign-food-card');
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        if (elementTop < windowHeight - 100) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
});

// Function to open modal with recipes
function openModal(category) {
    const modal = document.getElementById('recipe-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalGrid = document.getElementById('modal-recipe-grid');

    modalTitle.textContent = category.charAt(0).toUpperCase() + category.slice(1) + ' Recipes';
    modalGrid.innerHTML = '';

    recipes[category].forEach(recipe => {
        const recipeCard = document.createElement('div');
        recipeCard.className = 'recipe-card';
        recipeCard.innerHTML = `
            <img src="${encodeURI(recipe.img || '')}" alt="${recipe.title}">
            <h3>${recipe.title}</h3>
            <p>${recipe.desc}</p>
        `;
        modalGrid.appendChild(recipeCard);
    });

    modal.style.display = 'block';
}

// Close modal when clicking the close button
document.querySelector('.close-btn').addEventListener('click', function() {
    document.getElementById('recipe-modal').style.display = 'none';
});

// Close modal when clicking outside the modal content
window.addEventListener('click', function(event) {
    const modal = document.getElementById('recipe-modal');
    if (event.target === modal) {
        modal.style.display = 'none';
    }
});

// Helper: safely parse recipe input that might be an object or JSON string
function safeParseRecipe(input) {
	// If already an object, return as-is
	if (typeof input === 'object' && input !== null) return input;
	if (typeof input !== 'string') return null;
	try {
		return JSON.parse(input);
	} catch (e) {
		// try to unescape common HTML encodings and parse again
		try {
			return JSON.parse(input.replace(/&quot;/g, '"').replace(/&amp;/g, '&'));
		} catch (e2) {
			console.error('Failed to parse recipe:', e2);
			return null;
		}
	}
}

// Update openRecipeModal to accept object or JSON string
function openRecipeModal(recipeOrStr) {
	const recipe = safeParseRecipe(recipeOrStr);
	if (!recipe) return;
	const modal = document.getElementById('recipe-modal');
	const modalTitle = document.getElementById('modal-title');
	const modalContent = document.getElementById('modal-recipe-content');

	modalTitle.textContent = recipe.title;
	modalContent.innerHTML = `
        <img src="${encodeURI(recipe.img || '')}" alt="${recipe.title}">
        <p>${recipe.desc}</p>
        <h4>Ingredients:</h4>
        <ul>${(recipe.ingredients || []).map(ing => `<li>${ing}</li>`).join('')}</ul>
        <h4>Instructions:</h4>
        <ol>${(recipe.instructions || []).map(step => `<li>${step}</li>`).join('')}</ol>
    `;

	modal.style.display = 'block';
}

// Updated toggleRecipeDetails to accept object or JSON string and toggle display robustly
function toggleRecipeDetails(card, recipeOrStr) {
	const recipe = safeParseRecipe(recipeOrStr);
	// If parsing failed, try to extract info from the card itself
	let detailsDiv = card.querySelector('.recipe-details');
	if (detailsDiv) {
		// toggle using explicit 'none' vs '' so natural layout appears when shown
		detailsDiv.style.display = detailsDiv.style.display === 'none' ? '' : 'none';
		return;
	}

	// If we couldn't get recipe object, attempt to read from card DOM
	const title = recipe?.title || (card.querySelector('h3') ? card.querySelector('h3').textContent : '');
	const desc = recipe?.desc || (card.querySelector('p') ? card.querySelector('p').textContent : '');
	const ingredients = recipe?.ingredients || [];
	const instructions = recipe?.instructions || [];

	detailsDiv = document.createElement('div');
	detailsDiv.className = 'recipe-details';
	detailsDiv.innerHTML = `
            <h4>${title}</h4>
            <p>${desc}</p>
            <h5>Ingredients:</h5>
            <ul>${ingredients.map(ing => `<li>${ing}</li>`).join('')}</ul>
            <h5>Instructions:</h5>
            <ol>${instructions.map(step => `<li>${step}</li>`).join('')}</ol>
        `;
	card.appendChild(detailsDiv);
}

// Function to show ingredients for Dosa
function showIngredients() {
    const ingredients = document.getElementById('ingredients');
    ingredients.style.display = ingredients.style.display === 'none' ? 'block' : 'none';
}

// Initial animation setup
document.addEventListener('DOMContentLoaded', function() {
	// Category filtering
	document.querySelectorAll('.category-card').forEach(card => {
		card.addEventListener('click', function() {
			const category = this.getAttribute('data-category');
			const subgrid = this.querySelector('.recipe-subgrid');
			if (subgrid.innerHTML === '') {
				// Populate subgrid with recipes (use DOM APIs and event listeners to avoid inline-JSON issues)
				recipes[category].forEach(recipe => {
					const recipeCard = document.createElement('div');
					recipeCard.className = 'recipe-card';

					const img = document.createElement('img');
					img.src = encodeURI(recipe.img || '');
					img.alt = recipe.title;
					img.style.cursor = 'pointer';
					img.addEventListener('click', function(e) {
						e.stopPropagation();
						openRecipeModal(recipe); // pass object directly
					});

					const h3 = document.createElement('h3');
					h3.textContent = recipe.title;

					const p = document.createElement('p');
					p.textContent = recipe.desc;

					const btn = document.createElement('button');
					btn.className = 'view-recipe-btn';
					btn.textContent = 'View Recipe';
					btn.addEventListener('click', function(e) {
						e.stopPropagation();
						toggleRecipeDetails(recipeCard, recipe); // pass object directly
					});

					recipeCard.appendChild(img);
					recipeCard.appendChild(h3);
					recipeCard.appendChild(p);
					recipeCard.appendChild(btn);
					subgrid.appendChild(recipeCard);
				});
				this.classList.add('expanded');
			} else {
				// Toggle visibility
				this.classList.toggle('expanded');
			}
		});
	});

	// Foreign food filtering
	document.querySelectorAll('.foreign-food-card').forEach(card => {
		card.addEventListener('click', function() {
			const cuisine = this.getAttribute('data-cuisine');
			const subgrid = this.querySelector('.foreign-subgrid');
			if (subgrid.innerHTML === '') {
				// Populate subgrid with images, titles, and descriptions (use DOM APIs)
				foreignFoods[cuisine].forEach(food => {
					const foodCard = document.createElement('div');
					foodCard.className = 'recipe-card';

					const img = document.createElement('img');
					img.src = encodeURI(food.img || '');
					img.alt = food.title;
					img.style.cursor = 'pointer';
					img.addEventListener('click', function(e) {
						e.stopPropagation();
						openRecipeModal(food); // pass object directly
					});

					const h3 = document.createElement('h3');
					h3.textContent = food.title;

					const p = document.createElement('p');
					p.textContent = food.desc;

					const btn = document.createElement('button');
					btn.className = 'view-recipe-btn';
					btn.textContent = 'View Recipe';
					btn.addEventListener('click', function(e) {
						e.stopPropagation();
						toggleRecipeDetails(foodCard, food);
					});

					foodCard.appendChild(img);
					foodCard.appendChild(h3);
					foodCard.appendChild(p);
					foodCard.appendChild(btn);
					subgrid.appendChild(foodCard);
				});
				this.classList.add('expanded');
			} else {
				// Toggle visibility
				this.classList.toggle('expanded');
			}
		});
	});

	const elements = document.querySelectorAll('.category-card, .recipe-card, .foreign-food-card');
	elements.forEach(element => {
		element.style.opacity = '0';
		element.style.transform = 'translateY(20px)';
		element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
	});
});
