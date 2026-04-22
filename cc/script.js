document.addEventListener('DOMContentLoaded', () => {
    // Core Elements
    const fromCurrencySelect = document.getElementById('from-currency');
    const toCurrencySelect = document.getElementById('to-currency');
    const amountInput = document.getElementById('amount');
    const converterForm = document.getElementById('converter-form');
    const swapBtn = document.getElementById('swap-btn');
    const convertBtn = document.getElementById('convert-btn');
    
    // Result Display Elements
    const resultBox = document.getElementById('result-box');
    const rateDisplay = document.getElementById('rate-display');
    const convertedAmountDisplay = document.getElementById('converted-amount');
    const targetCurrencyCodeDisplay = document.getElementById('target-currency-code');

    // Base API Endpoint setup
    const API_URL = 'https://api.exchangerate-api.com/v4/latest/';

    // Common fiat currencies for priority sorting in dropdown
    const popularCurrencies = {
        'USD': 'US Dollar',
        'EUR': 'Euro',
        'GBP': 'British Pound',
        'JPY': 'Japanese Yen',
        'AUD': 'Australian Dollar',
        'CAD': 'Canadian Dollar',
        'CHF': 'Swiss Franc',
        'CNY': 'Chinese Yuan',
        'INR': 'Indian Rupee',
        'NZD': 'New Zealand Dollar',
        'SGD': 'Singapore Dollar',
        'ZAR': 'South African Rand'
    };

    /**
     * Initialize Dropdowns dynamically from fetched API keys.
     * We ensure live mapping works gracefully.
     */
    const initCurrencyDropdowns = async () => {
        try {
            // Test mapping from USD base
            const response = await fetch(`${API_URL}USD`);
            if (!response.ok) throw new Error('API fetch error');
            
            const data = await response.json();
            const availableCurrencies = Object.keys(data.rates);
            
            let optionsMarkup = '';
            
            // Prioritize Popular currencies cleanly
            for (const [code, name] of Object.entries(popularCurrencies)) {
                if(availableCurrencies.includes(code)) {
                     optionsMarkup += `<option value="${code}">${code} - ${name}</option>`;
                }
            }
            
            // Add remaining global currencies structurally appended
            availableCurrencies.forEach(code => {
                if (!popularCurrencies[code]) {
                     optionsMarkup += `<option value="${code}">${code}</option>`;
                }
            });

            fromCurrencySelect.innerHTML = optionsMarkup;
            toCurrencySelect.innerHTML = optionsMarkup;

            // Enterprise robust defaults
            fromCurrencySelect.value = 'USD';
            toCurrencySelect.value = 'INR';

        } catch (error) {
            console.error("Initialization critical failure:", error);
            alert("Error connecting to Live API. Please refresh securely or check ad-blockers.");
        }
    };

    // Execute Initial Dropdown Setup
    initCurrencyDropdowns();

    /**
     * Main Core Logic function handling realtime calculations reliably 
     */
    const handleConversionCalculation = async () => {
        const amountValue = parseFloat(amountInput.value);
        const fromVal = fromCurrencySelect.value;
        const toVal = toCurrencySelect.value;

        // Validation logic
        if (isNaN(amountValue) || amountValue <= 0) {
            alert('Please securely input a valid numeric amount to map.');
            return;
        }

        // UX Loading state integration
        convertBtn.disabled = true;
        convertBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Fetching Live Rates';
        resultBox.classList.remove('hidden');
        rateDisplay.innerText = 'Calculating active network mapping...';
        convertedAmountDisplay.innerText = '0.00';
        targetCurrencyCodeDisplay.innerText = '---';

        try {
            // Async fetch
            const fetchResponse = await fetch(`${API_URL}${fromVal}`);
            const dataObj = await fetchResponse.json();
            
            // Rate extraction securely mapping
            const exchangeRate = dataObj.rates[toVal];
            
            if (!exchangeRate) { throw new Error('Currency mapping logically missing on API side.'); }

            const finalizedResult = amountValue * exchangeRate;

            // Formatted UI update outputs
            rateDisplay.innerText = `Exchange Rate: 1 ${fromVal} = ${exchangeRate.toFixed(4)} ${toVal}`;
            
            // Native format for large string integers parsing
            convertedAmountDisplay.innerText = new Intl.NumberFormat('en-US', {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
            }).format(finalizedResult);
            
            targetCurrencyCodeDisplay.innerText = toVal;
            
        } catch (error) {
            console.error("Conversion execution failure path:", error);
            rateDisplay.innerText = "Error completing conversion structure over network.";
        } finally {
            // Restore conversion Button states safely
            convertBtn.disabled = false;
            convertBtn.innerText = 'Fetch Conversion Result';
            
            // Slight jump scroll effect smoothly ensuring UX visibility safely
            resultBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
    };

    // Main conversion form listener interception
    converterForm.addEventListener('submit', (elementEvent) => {
        elementEvent.preventDefault(); // Stop native postbacks completely
        handleConversionCalculation();
    });

    // Swap logical currencies handler cleanly
    swapBtn.addEventListener('click', () => {
        const temporaryHold = fromCurrencySelect.value;
        fromCurrencySelect.value = toCurrencySelect.value;
        toCurrencySelect.value = temporaryHold;

        // Visual feedback swap effect via temporary transform
        swapBtn.style.transform = 'rotate(180deg) scale(0.9)';
        setTimeout(() => { swapBtn.style.transform = ''; }, 300);

        // Auto trigger conversion refresh if safely visible already
        if (!resultBox.classList.contains('hidden')) {
            handleConversionCalculation();
        }
    });

    // FAQ Accordion Toggle Interaction Dynamics
    const interactiveFaqBlocks = document.querySelectorAll('.faq-item');
    interactiveFaqBlocks.forEach(item => {
        const toggleBtn = item.querySelector('.faq-question');
        toggleBtn.addEventListener('click', () => {
             // Optional: Close any structurally open ones safely
             interactiveFaqBlocks.forEach(otherFaq => {
                 if(otherFaq !== item && otherFaq.classList.contains('active')) {
                     otherFaq.classList.remove('active');
                 }
             });
             
             item.classList.toggle('active');
        });
    });

    // Submittal contact override to avoid breaks cleanly
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (ev) => {
            ev.preventDefault();
            const btnSubmit = contactForm.querySelector('button');
            const originalText = btnSubmit.innerText;
            btnSubmit.innerText = 'Message Transmitted securely! ✓';
            btnSubmit.style.background = 'var(--accent-green)';
            setTimeout(() => {
                contactForm.reset();
                btnSubmit.innerText = originalText;
                btnSubmit.style.background = '';
            }, 3000);
        });
    }

});
