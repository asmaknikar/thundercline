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
		await setupThunderbirdAPIs()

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
	console.log("Thundercline: Setting up Thunderbird APIs...")

	try {
		// Listen for tab updates to detect compose windows
		messenger.tabs.onUpdated.addListener(async (tabId, changeInfo, tab) => {
			// Check if the tab is a compose window and has finished loading
			if (changeInfo.status === "complete" && tab.type === "messageCompose") {
				console.log("Thundercline: Compose window detected via tabs.onUpdated, injecting script...")

				// Inject the compose content script
				await injectComposeScript(tabId)
			}
		})

		// Listen for window creation to detect new compose windows
		messenger.windows.onCreated.addListener(async (window) => {
			console.log("Thundercline: New window created, checking for compose tabs...")

			// Get the window details with tabs populated
			const fullWindow = await messenger.windows.get(window.id!, { populate: true })

			if (fullWindow.tabs) {
				for (const tab of fullWindow.tabs) {
					if (tab.type === "messageCompose") {
						console.log("Thundercline: Compose window detected via windows.onCreated, injecting script...")
						await injectComposeScript(tab.id!)
					}
				}
			}
		})

		console.log("Thundercline: Tab and window listeners set up successfully")
	} catch (error) {
		console.error("Thundercline: Failed to set up listeners:", error)
	}
}

/**
 * Inject the compose content script into a tab
 */
async function injectComposeScript(tabId: number): Promise<void> {
	try {
		const scriptingApi = (messenger as any).scripting
		if (scriptingApi && scriptingApi.executeScript) {
			await scriptingApi.executeScript({
				target: { tabId },
				func: () => {
					// Simple test script to verify injection
					document.body.style.backgroundColor = "lightyellow"
					document.body.innerHTML = "THUNDERCLINE LOADED: " + document.body.innerHTML
					console.log("Thundercline compose script injected successfully")
				},
			})
			console.log(`Thundercline: Script injected into tab ${tabId}`)
		} else {
			console.warn("Thundercline: Scripting API not available for injection")
		}
	} catch (error) {
		console.error(`Thundercline: Failed to inject script into tab ${tabId}:`, error)
	}
}

/**
 * Set up browser action click handler
 */
function setupBrowserAction() {
	// Listen for extension button clicks
	browser.action.onClicked.addListener(() => {
		messenger.action.openPopup()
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
