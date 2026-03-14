
/**
 * Payment Manager for Traventure
 * Handles the Mock Payment Flow and simulated transactions.
 */

// Inject Payment Modal HTML into Body
function injectPaymentModal() {
    if (document.getElementById('paymentModal')) return;

    const modalHTML = `
    <div class="payment-modal-overlay" id="paymentOverlay">
        <div class="payment-modal" id="paymentModal">
            <!-- Header -->
            <div class="payment-header">
                <h3 class="text-xl font-bold">Secure Payment</h3>
                <button class="close-btn" onclick="PaymentManager.close()">
                    <i class="fa-solid fa-xmark"></i>
                </button>
            </div>

            <!-- Content -->
            <div class="payment-content">
                
                <!-- 1. Selection State -->
                <div id="paymentSelectionState">
                    <div class="flex-between" style="margin-bottom: 2rem;">
                        <span class="text-muted">Total Amount</span>
                        <span class="text-2xl font-bold text-accent" id="paymentAmount">₹0</span>
                    </div>

                    <div class="payment-methods">
                        <div class="payment-method-btn active" onclick="PaymentManager.switchMethod('card')">
                            <i class="fa-regular fa-credit-card text-xl"></i>
                            <div class="text-xs mt-2">Card</div>
                        </div>
                        <div class="payment-method-btn" onclick="PaymentManager.switchMethod('upi')">
                            <i class="fa-brands fa-google-pay text-xl"></i>
                            <div class="text-xs mt-2">UPI</div>
                        </div>
                    </div>

                    <!-- Card Form -->
                    <div id="cardForm" class="payment-form active">
                        <div class="credit-card-visual">
                            <div class="chip"></div>
                            <div class="text-lg" style="letter-spacing: 2px; margin-bottom: 1rem;">•••• •••• •••• 4242</div>
                            <div class="flex-between text-sm">
                                <span>TRAVENTURE USER</span>
                                <span>12/28</span>
                            </div>
                        </div>
                        <button class="btn btn-primary" style="width: 100%;" onclick="PaymentManager.process()">
                            Pay Now
                        </button>
                    </div>

                    <!-- UPI Form -->
                    <div id="upiForm" class="payment-form text-center">
                        <img src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=upi://pay?pa=traventure@upi" 
                             style="border-radius: 12px; margin-bottom: 1.5rem; border: 4px solid white;">
                        <p class="text-sm text-muted mb-4">Scan using any UPI App</p>
                        <button class="btn btn-primary" style="width: 100%;" onclick="PaymentManager.process()">
                            Simulate Payment
                        </button>
                    </div>
                </div>

                <!-- 2. Processing State -->
                <div id="paymentProcessingState" class="processing-state">
                    <div class="spinner"></div>
                    <h3 class="font-bold text-lg">Processing Payment...</h3>
                    <p class="text-sm text-muted">Please do not close this window.</p>
                </div>

                <!-- 3. Success State -->
                <div id="paymentSuccessState" class="success-state">
                    <div class="check-circle"><i class="fa-solid fa-check"></i></div>
                    <h3 class="font-bold text-lg text-accent">Booking Confirmed!</h3>
                    <p class="text-sm text-muted mb-4">Your trip has been successfully booked.</p>
                    <button class="btn btn-outline" onclick="window.location.href='profile.html'">
                        View Booking
                    </button>
                </div>

            </div>
        </div>
    </div>
    `;

    document.body.insertAdjacentHTML('beforeend', modalHTML);
}

export const PaymentManager = {
    currentBooking: null,

    init: () => {
        if (!document.getElementById('paymentModal')) {
            injectPaymentModal();
        }
        // Bind global functions for onclick events in injected HTML
        window.PaymentManager = PaymentManager;
    },

    open: (bookingData) => {
        PaymentManager.currentBooking = bookingData;
        document.getElementById('paymentAmount').innerText = bookingData.price;
        // Check if there's a specific title element in the modal, if not add or use console for now.
        // Actually, let's update the modal title to show "Booking for [Package Name]" if possible.
        // Or better, add a subtitle. For now, the amount is the critical part functionality-wise.

        // Let's inject a subtitle logic if we want to show "2 Adults..."
        const header = document.querySelector('.payment-header h3');
        if (header) header.innerHTML = `Confirm: <span class="text-sm font-normal text-muted">${bookingData.title}</span>`;

        // Reset State
        document.getElementById('paymentSelectionState').style.display = 'block';
        document.getElementById('paymentProcessingState').style.display = 'none';
        document.getElementById('paymentSuccessState').style.display = 'none';

        document.getElementById('paymentOverlay').classList.add('active');
    },

    close: () => {
        document.getElementById('paymentOverlay').classList.remove('active');
    },

    switchMethod: (method) => {
        document.querySelectorAll('.payment-method-btn').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.payment-form').forEach(f => f.classList.remove('active'));

        if (method === 'card') {
            document.querySelectorAll('.payment-method-btn')[0].classList.add('active');
            document.getElementById('cardForm').classList.add('active');
        } else {
            document.querySelectorAll('.payment-method-btn')[1].classList.add('active');
            document.getElementById('upiForm').classList.add('active');
        }
    },

    process: () => {
        // Show Processing
        document.getElementById('paymentSelectionState').style.display = 'none';
        document.getElementById('paymentProcessingState').style.display = 'block';

        setTimeout(() => {
            // Success
            PaymentManager.complete();
        }, 2000);
    },

    complete: () => {
        document.getElementById('paymentProcessingState').style.display = 'none';
        document.getElementById('paymentSuccessState').style.display = 'block';

        // Save Booking to LocalStorage
        const bookings = JSON.parse(localStorage.getItem('traventure_bookings') || '[]');
        bookings.push({
            ...PaymentManager.currentBooking,
            date: new Date().toLocaleDateString(),
            status: 'Confirmed',
            id: 'BK' + Date.now()
        });
        localStorage.setItem('traventure_bookings', JSON.stringify(bookings));
    }
};
