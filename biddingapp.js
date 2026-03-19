// Bid data management
let bids = [];

// localStorage key
const STORAGE_KEY = 'bidAppData';

// DOM Elements
const bidder1Input = document.getElementById('bidder1Input');
const bidder2Input = document.getElementById('bidder2Input');
const bidder1Btn = document.getElementById('bidder1Btn');
const bidder2Btn = document.getElementById('bidder2Btn');
const clearBidsBtn = document.getElementById('clearBidsBtn');
const bidHistory = document.getElementById('bidHistory');
const highestBidderDisplay = document.getElementById('highestBidderDisplay');

// Event Listeners
bidder1Btn.addEventListener('click', () => placeBid('Bidder 1', bidder1Input));
bidder2Btn.addEventListener('click', () => placeBid('Bidder 2', bidder2Input));
clearBidsBtn.addEventListener('click', clearAllBids);

// Initialize app on page load
window.addEventListener('DOMContentLoaded', loadFromStorage);

/**
 * Place a bid for a specific bidder
 */
function placeBid(bidderName, inputElement) {
    const bidAmount = inputElement.value.trim();

    // Validation
    if (!bidAmount) {
        showError(inputElement, 'Please enter a bid amount');
        return;
    }

    const numericBid = parseFloat(bidAmount);

    if (isNaN(numericBid)) {
        showError(inputElement, 'Bid must be a valid number');
        return;
    }

    if (numericBid <= 0) {
        showError(inputElement, 'Bid must be greater than 0');
        return;
    }

    // Clear any previous errors
    clearError(inputElement);

    // Create bid object with timestamp
    const bidObject = {
        bidder: bidderName,
        amount: numericBid,
        time: new Date().toLocaleTimeString()
    };

    // Add to bids array
    bids.push(bidObject);

    // Update UI
    updateBidHistory();
    updateHighestBidder();

    // Save to localStorage
    saveToStorage();

    // Clear input
    inputElement.value = '';
    inputElement.focus();
}

/**
 * Update the bid history display
 */
function updateBidHistory() {
    if (bids.length === 0) {
        bidHistory.innerHTML = '<p class="empty-message">No bids yet</p>';
        return;
    }

    let historyHTML = '';
    
    // Display bids in reverse order (newest first)
    for (let i = bids.length - 1; i >= 0; i--) {
        const bid = bids[i];
        historyHTML += `
            <div class="bid-item">
                <div class="bid-item-info">
                    <span class="bid-item-bidder">${bid.bidder}</span>
                    <span class="bid-item-amount">$${bid.amount.toFixed(2)}</span>
                </div>
                <span class="bid-item-time">${bid.time}</span>
            </div>
        `;
    }

    bidHistory.innerHTML = historyHTML;
}

/**
 * Update the highest bidder panel
 */
function updateHighestBidder() {
    if (bids.length === 0) {
        highestBidderDisplay.innerHTML = `
            <p class="bidder-name">No bids yet</p>
            <p class="bid-amount">-</p>
        `;
        return;
    }

    // Find the highest bid (first occurrence in case of tie)
    let highestBid = bids[0];
    for (let i = 1; i < bids.length; i++) {
        if (bids[i].amount > highestBid.amount) {
            highestBid = bids[i];
        }
    }

    highestBidderDisplay.innerHTML = `
        <p class="bidder-name">${highestBid.bidder}</p>
        <p class="bid-amount">$${highestBid.amount.toFixed(2)}</p>
    `;
}

/**
 * Clear all bids
 */
function clearAllBids() {
    // Clear bids array
    bids = [];

    // Update UI
    updateBidHistory();
    updateHighestBidder();

    // Clear input fields
    bidder1Input.value = '';
    bidder2Input.value = '';

    // Clear localStorage
    localStorage.removeItem(STORAGE_KEY);

    // Clear any error messages
    clearError(bidder1Input);
    clearError(bidder2Input);
}

/**
 * Show error message on input field
 */
function showError(inputElement, message) {
    inputElement.classList.add('error');
    
    // Remove existing error message
    const existingError = inputElement.parentElement.querySelector('.error-message');
    if (existingError) {
        existingError.remove();
    }

    // Add new error message
    const errorMsg = document.createElement('p');
    errorMsg.className = 'error-message';
    errorMsg.textContent = message;
    inputElement.parentElement.appendChild(errorMsg);
}

/**
 * Clear error message from input field
 */
function clearError(inputElement) {
    inputElement.classList.remove('error');
    
    const errorMsg = inputElement.parentElement.querySelector('.error-message');
    if (errorMsg) {
        errorMsg.remove();
    }
}

/**
 * Save bids to localStorage
 */
function saveToStorage() {
    try {
        const data = JSON.stringify(bids);
        localStorage.setItem(STORAGE_KEY, data);
    } catch (error) {
        console.error('Error saving to localStorage:', error);
    }
}

/**
 * Load bids from localStorage
 */
function loadFromStorage() {
    try {
        const data = localStorage.getItem(STORAGE_KEY);
        if (data) {
            bids = JSON.parse(data);
            updateBidHistory();
            updateHighestBidder();
        }
    } catch (error) {
        console.error('Error loading from localStorage:', error);
        bids = [];
    }
}
