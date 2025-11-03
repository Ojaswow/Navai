const promptInput = document.getElementById('promptInput');
const submitBtn = document.getElementById('submitBtn');
const responseContainer = document.getElementById('responseContainer');

submitBtn.addEventListener('click', async () => {
    const prompt = promptInput.value;
    if (!prompt) {
        alert('Please enter a prompt.');
        return;
    }

    try {
        const response = await fetch('/.netlify/functions/proxy-to-google-ai', {
            method: 'POST',
            body: JSON.stringify({ prompt }),
        });

        const data = await response.json();
        const aiResponse = data.candidates[0].content.parts[0].text;
        responseContainer.textContent = aiResponse;
    } catch (error) {
        console.error('Error:', error);
        responseContainer.textContent = 'An error occurred. Please try again.';
    }
});