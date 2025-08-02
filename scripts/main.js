// This function creates a pricing card HTML element from provided data
function createPricingCard(title, price, features) {
    // Create the main card container
    const card = document.createElement('div');
    card.classList.add('pricing');

    // Create the features list by mapping the array to HTML list items
    const featuresHtml = features.map(feature => `<li>${feature}</li>`).join('');

    // Use template literals to create the entire card's inner HTML
    card.innerHTML = `
        <h2 class="title">${title}</h2>
        <p class="price">${price}</p>
        <ul class="features">
            ${featuresHtml}
        </ul>
        <button class="btn">Start Trial</button>
    `;

    return card;
}

// Get the container element where we will append the cards
const container = document.getElementById('pricing-cards-container');

// Define data for a few different pricing plans
const basicPlan = {
    title: "Basic Plan",
    price: "$9.99 /month",
    features: [
        "1 GB Storage",
        "Basic Support",
        "All Core Features"
    ]
};

const proPlan = {
    title: "Pro Plan",
    price: "$29.99 /month",
    features: [
        "5 GB Storage",
        "Priority Support",
        "Advanced Analytics",
        "Custom Branding"
    ]
};

const enterprisePlan = {
    title: "Enterprise Plan",
    price: "$99.99 /month",
    features: [
        "Unlimited Storage",
        "24/7 Dedicated Support",
        "All Features Unlocked",
        "Custom Integrations"
    ]
};

// Create the cards using the function and append them to the container
container.appendChild(createPricingCard(basicPlan.title, basicPlan.price, basicPlan.features));
container.appendChild(createPricingCard(proPlan.title, proPlan.price, proPlan.features));
container.appendChild(createPricingCard(enterprisePlan.title, enterprisePlan.price, enterprisePlan.features));
