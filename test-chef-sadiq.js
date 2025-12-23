async function testChefSadiq() {
    const testQueries = [
        "How do I make jollof rice?",
        "What can I substitute for tomatoes?",
        "Tell me about Nigerian cuisine.",
        "What is the best way to cook plantains?",
        "How do I make my stew less spicy?",
        "What is the secret to tender meat?",
        "What spices are essential in Nigerian cooking?",
        "Can you tell me about the health benefits of palm oil?"
    ];

    for (const query of testQueries) {
        console.log(`User: ${query}`);
        const response = await chefSadiq.generateResponse(query);
        console.log(`Chef Sadiq: ${response}`);
    }
}

testChefSadiq();
