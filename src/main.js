import * as Sentry from "@sentry/capacitor";
import * as SentryReact from "@sentry/react";
Sentry.init(
  {
    dsn: "https://2a40470e568fd5518075f68956568244@o87286.ingest.us.sentry.io/4509923084926976",
        sendDefaultPii: false,
        environment: "development",
        release: "gabmSentry@1.0.0",
        dist: "1",
        debug: true,
        integrations: [
            Sentry.browserTracingIntegration(),
            Sentry.replayIntegration(),
        ],
        // Set tracesSampleRate to 1.0 to capture 100%
        // of transactions for tracing.
        // We recommend adjusting this value in production
        // Learn more at
        // https://docs.sentry.io/platforms/javascript/configuration/options/#traces-sample-rate
        tracesSampleRate: 1.0,
        // Set `tracePropagationTargets` to control for which URLs distributed tracing should be enabled
        tracePropagationTargets: [
            "localhost"
        ],
        // Session Replay
        replaysSessionSampleRate: 1.0, // This sets the sample rate at 10%. You may want to change it to 100% while in development and then sample at a lower rate in production.
        replaysOnErrorSampleRate: 1.0 // 
  },
  // Forward the init method from @sentry/react
  SentryReact.init,
);

// Proper multi-screen navigation functionality
let submittedData = '';
let currentScreen = 'screen1';
let navigationHistory = ['screen1'];

function updateNavigationIndicator() {
    const indicator = document.getElementById('navIndicator');
    const screenNumber = currentScreen === 'screen1' ? '1' : '2';
    indicator.textContent = `Screen ${screenNumber} of 2`;
}

function navigateToScreen(screenId) {
    // Validate input if navigating to screen2
    if (screenId === 'screen2') {
        const userInput = document.getElementById('userInput').value.trim();
        if (userInput === '') {
            document.getElementById('status').innerHTML = '⚠️ Please enter some text before navigating.';
            return;
        }
        
        // Store the submitted data
        submittedData = userInput;
        
        // Display the result on the second screen
        const resultElement = document.getElementById('result');
        const timestamp = new Date().toLocaleString();
        
        resultElement.innerHTML = `
            <strong>Submitted Text:</strong> "${userInput}"<br>
            <strong>Submitted at:</strong> ${timestamp}<br>
            <strong>Character count:</strong> ${userInput.length}<br>
            <strong>Navigation count:</strong> ${navigationHistory.length}
        `;
        
        // Clear the input field for next use
        document.getElementById('userInput').value = '';
    }
    
    // Add to navigation history
    if (screenId !== currentScreen) {
        navigationHistory.push(screenId);
    }
    
    // Update current screen
    currentScreen = screenId;
    
    // Perform screen transition
    performScreenTransition(screenId);
    
    // Update navigation indicator
    updateNavigationIndicator();
    
    // Reset status messages
    if (screenId === 'screen1') {
        document.getElementById('status').innerHTML = 'Ready to navigate! Enter some text above.';
    }
}

function performScreenTransition(targetScreenId) {
    const currentScreenElement = document.querySelector('.screen.active');
    const targetScreenElement = document.getElementById(targetScreenId);
    
    if (currentScreenElement) {
        // Slide out current screen
        currentScreenElement.classList.remove('active');
        currentScreenElement.classList.add('hidden');
    }
    
    // Slide in target screen
    targetScreenElement.classList.remove('hidden');
    targetScreenElement.classList.add('active', 'screen-transition');
    
    // Remove transition class after animation
    setTimeout(() => {
        targetScreenElement.classList.remove('screen-transition');
    }, 400);
}

function goBack() {
    // Remove current screen from history
    navigationHistory.pop();
    
    // Navigate to previous screen
    const previousScreen = navigationHistory[navigationHistory.length - 1] || 'screen1';
    navigateToScreen(previousScreen);
}

function showAlert() {
    if (typeof alert !== 'undefined') {
        alert(`Hello from Capacitor! You're on ${currentScreen}. Navigation history: ${navigationHistory.join(' → ')}`);
    } else {
        const statusId = currentScreen === 'screen1' ? 'status' : 'status2';
        document.getElementById(statusId).innerHTML = `Alert: Hello from Capacitor! You're on ${currentScreen}. Navigation history: ${navigationHistory.join(' → ')}`;
    }
}

function getDeviceInfo() {
    const statusId = currentScreen === 'screen1' ? 'status' : 'status2';
    const status = document.getElementById(statusId);
    
    const userAgent = navigator.userAgent;
    const platform = navigator.platform;
    const language = navigator.language;
    
    status.innerHTML = `
        <strong>Device Information:</strong><br>
        Platform: ${platform}<br>
        User Agent: ${userAgent.substring(0, 50)}...<br>
        Language: ${language}<br>
        Screen: ${screen.width}x${screen.height}<br>
        Current Screen: ${currentScreen}<br>
        Navigation History: ${navigationHistory.join(' → ')}
    `;
}

// Handle Enter key press in input field
function handleKeyPress(event) {
    if (event.key === 'Enter') {
        navigateToScreen('screen2');
    }
}

// Handle browser back button
window.addEventListener('popstate', function(event) {
    if (navigationHistory.length > 1) {
        goBack();
    }
});

// Expose functions to global scope for HTML onclick handlers
window.navigateToScreen = navigateToScreen;
window.showAlert = showAlert;
window.getDeviceInfo = getDeviceInfo;

// Initialize app
document.addEventListener('DOMContentLoaded', function() {
    console.log('Proper multi-screen Capacitor app loaded successfully!');
    
    // Add event listener for Enter key on input field
    document.getElementById('userInput').addEventListener('keypress', handleKeyPress);
    
    // Initialize navigation indicator
    updateNavigationIndicator();
    
    // Add initial state to browser history
    if (window.history && window.history.pushState) {
        window.history.pushState({ screen: 'screen1' }, 'Screen 1', '#screen1');
    }
});

