/**
 * Thunderbird Extension Entry Point
 *
 * This file serves as the main entry point for the Thunderbird extension.
 * It initializes the extension and sets up Thunderbird-specific functionality.
 */

console.log("Thundercline Extension: Initializing...")

// Thunderbird extension initialization
// This will be replaced with actual Thunderbird API integration
async function initializeThunderbirdExtension() {
	console.log("Thundercline: Setting up Thunderbird-specific functionality...")

	try {
		// Initialize Thunderbird-specific APIs
		// await setupThunderbirdAPIs();

		// Set up message listeners for communication with the webview
		// setupMessageListeners();

		// Set up browser action click handler
		setupBrowserAction()

		console.log("Thundercline: Extension initialized successfully")
	} catch (error) {
		console.error("Thundercline: Failed to initialize extension:", error)
	}
}

/**
 * Set up Thunderbird-specific APIs and functionality
 */
async function setupThunderbirdAPIs() {
	// Thunderbird-specific API initialization will go here
	// This will include:
	// - Mail account access
	// - Message reading/composing
	// - Address book integration
	// - Thunderbird UI integration

	console.log("Thundercline: Setting up Thunderbird APIs...")

	// TODO: Implement actual Thunderbird API integration
	// For now, this is a placeholder
}

/**
 * Set up browser action click handler
 */
function setupBrowserAction() {
	// Listen for extension button clicks
	browser.action.onClicked.addListener(() => {
		console.log("Thundercline: Extension button clicked - opening popup")
	})

	console.log("Thundercline: Browser action listener set up")
}

/**
 * Set up message listeners for communication with the webview UI
 */
function setupMessageListeners() {
	// Listen for messages from the webview
	messenger.runtime.onMessage.addListener((message: any, sender: any, sendResponse: (response?: any) => void) => {
		console.log("Thundercline: Received message:", message)

		// Handle different message types
		switch (message.type) {
			case "ping":
				sendResponse({ type: "pong", data: "Thunderbird extension is running" })
				break

			case "getAccounts":
				// TODO: Implement account retrieval
				sendResponse({ type: "accounts", data: [] })
				break

			case "getMessages":
				// TODO: Implement message retrieval
				sendResponse({ type: "messages", data: [] })
				break

			default:
				console.warn("Thundercline: Unknown message type:", message.type)
				sendResponse({ type: "error", data: "Unknown message type" })
		}

		return true // Keep message channel open for async response
	})

	console.log("Thundercline: Message listeners set up")
}

/**
 * Handle extension lifecycle events
 */

// Extension installed or updated
messenger.runtime.onInstalled.addListener((details: messenger.runtime._OnInstalledDetails) => {
	console.log("Thundercline: Extension installed/updated:", details.reason)

	if (details.reason === "install") {
		// First-time installation
		console.log("Thundercline: First installation - setting up initial state")
	} else if (details.reason === "update") {
		// Extension updated
		console.log("Thundercline: Extension updated from version", details.previousVersion)
	}
})

// Extension startup
messenger.runtime.onStartup.addListener(() => {
	console.log("Thundercline: Extension starting up...")
	initializeThunderbirdExtension()
})

// Initialize the extension
initializeThunderbirdExtension()

console.log("Thundercline: Extension entry point loaded")
