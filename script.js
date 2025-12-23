// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on links
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Recipe data storage - Check if we need to initialize from recipes-data.js
let recipes = JSON.parse(localStorage.getItem('spiceTrailRecipes')) || [];

// Function to load recipes from external file
function loadRecipesFromDataFile() {
    // This function will be called after recipes-data.js is loaded
    if (typeof getAllRecipes === 'function') {
        const allRecipes = getAllRecipes();
        if (allRecipes.length > 0) {
            localStorage.setItem('spiceTrailRecipes', JSON.stringify(allRecipes));
            recipes = allRecipes;
            console.log(`Loaded ${allRecipes.length} recipes from database`);
        }
    }
}

// Initialize recipes if localStorage is empty
if (recipes.length === 0) {
    // Load the recipe database script
    const script = document.createElement('script');
    script.src = 'recipes-data.js';
    script.onload = loadRecipesFromDataFile;
    document.head.appendChild(script);
}

// Form validation for recipe submission
function validateRecipeForm(formData) {
    const errors = [];
    
    if (!formData.title.trim()) errors.push('Recipe title is required');
    if (!formData.description.trim()) errors.push('Description is required');
    if (!formData.category) errors.push('Category is required');
    if (!formData.time) errors.push('Preparation time is required');
    if (!formData.ingredients.trim()) errors.push('Ingredients are required');
    if (!formData.instructions.trim()) errors.push('Instructions are required');
    
    return errors;
}

// Save recipe to local storage
function saveRecipe(recipeData) {
    const newRecipe = {
        id: Date.now(),
        ...recipeData,
        createdAt: new Date().toISOString()
    };
    
    recipes.push(newRecipe);
    localStorage.setItem('spiceTrailRecipes', JSON.stringify(recipes));
    return newRecipe;
}

// Get recipes by category
function getRecipesByCategory(category) {
    if (category === 'all') return recipes;
    return recipes.filter(recipe => recipe.category === category);
}

// Search recipes
function searchRecipes(query) {
    return recipes.filter(recipe =>
        recipe.title.toLowerCase().includes(query.toLowerCase()) ||
        recipe.description.toLowerCase().includes(query.toLowerCase()) ||
        recipe.category.toLowerCase().includes(query.toLowerCase())
    );
}

// Animation on scroll
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fade-in');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.recipe-card, .category-card').forEach(card => {
        observer.observe(card);
    });
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initScrollAnimations();
    
    // Add loading animation to buttons
    document.querySelectorAll('.btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            if (this.href && this.getAttribute('href').startsWith('#')) {
                return; // Allow smooth scrolling
            }
            
            this.classList.add('loading');
            setTimeout(() => {
                this.classList.remove('loading');
            }, 1000);
        });
    });
});

// Toast notifications
function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = message;
    toast.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 2rem;
        background: ${type === 'success' ? '#27ae60' : '#e74c3c'};
        color: white;
        border-radius: 5px;
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Add CSS for toast animations
const toastStyles = document.createElement('style');
toastStyles.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
    
    .btn.loading {
        position: relative;
        color: transparent;
    }
    
    .btn.loading::after {
        content: '';
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        width: 20px;
        height: 20px;
        border: 2px solid transparent;
        border-top: 2px solid white;
        border-radius: 50%;
        animation: spin 1s linear infinite;
    }
`;
document.head.appendChild(toastStyles);

// Export functions for use in other pages
window.SpiceTrail = {
    recipes,
    saveRecipe,
    getRecipesByCategory,
    searchRecipes,
    validateRecipeForm,
    showToast
};
