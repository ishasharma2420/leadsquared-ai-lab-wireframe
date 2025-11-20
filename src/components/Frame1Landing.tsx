export function Frame1Landing({ onNavigate }: { onNavigate?: (frame: number) => void }) {
  return (
    <div className="max-w-7xl mx-auto p-8">
      <div className="flex gap-8">
        {/* Main Content */}
        <div className="flex-1">
          {/* Header */}
          <div className="mb-12">
            <h1 className="text-gray-900 mb-4">Welcome to the LeadSquared AI Lab</h1>
            <p className="text-gray-600">
              Choose your journey to see AI agents orchestrate real workflows.
            </p>
          </div>

          {/* Journey Selection */}
          <div className="grid grid-cols-2 gap-6">
            {/* Healthcare Journey */}
            <div className="border-2 border-gray-400 p-6">
              <button className="w-full bg-gray-900 text-white py-4 px-6 mb-6 border border-gray-900 hover:bg-gray-800">
                Healthcare
              </button>
              
              <div className="space-y-3">
                <div className="border border-gray-300 p-4 bg-white">
                  <h3 className="text-gray-900 mb-1">60 Seconds to Scheduled</h3>
                  <p className="text-gray-500 text-sm">Automated appointment booking</p>
                </div>
                <div className="border border-gray-300 p-4 bg-white">
                  <h3 className="text-gray-900 mb-1">No-Show Averted</h3>
                  <p className="text-gray-500 text-sm">Predictive nudges & rebooking</p>
                </div>
                <div className="border border-gray-300 p-4 bg-white">
                  <h3 className="text-gray-900 mb-1">Analytics Agent</h3>
                  <p className="text-gray-500 text-sm">Real-time insights & trends</p>
                </div>
                <div className="border border-gray-300 p-4 bg-white">
                  <h3 className="text-gray-900 mb-1">Prompt-to-Report Copilot</h3>
                  <p className="text-gray-500 text-sm">Natural language reporting</p>
                </div>
              </div>
            </div>

            {/* Education Journey */}
            <div className="border-2 border-gray-400 p-6">
              <button className="w-full bg-gray-900 text-white py-4 px-6 mb-6 border border-gray-900 hover:bg-gray-800">
                Education
              </button>
              
              <div className="space-y-3">
                <div className="border border-gray-300 p-4 bg-white">
                  <h3 className="text-gray-900 mb-1">60 Seconds to Scheduled</h3>
                  <p className="text-gray-500 text-sm">Instant enrollment meetings</p>
                </div>
                <div className="border border-gray-300 p-4 bg-white">
                  <h3 className="text-gray-900 mb-1">No-Show Averted</h3>
                  <p className="text-gray-500 text-sm">Student engagement automation</p>
                </div>
                <div className="border border-gray-300 p-4 bg-white">
                  <h3 className="text-gray-900 mb-1">Analytics Agent</h3>
                  <p className="text-gray-500 text-sm">Enrollment funnel insights</p>
                </div>
                <div className="border border-gray-300 p-4 bg-white">
                  <h3 className="text-gray-900 mb-1">Prompt-to-Report Copilot</h3>
                  <p className="text-gray-500 text-sm">Custom report generation</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* AI Avatar Panel */}
        <div className="w-80 border-2 border-gray-400 p-6 bg-white">
          <div className="text-gray-500 text-sm mb-4">AI AVATAR</div>
          <div className="border border-gray-300 bg-gray-100 aspect-square mb-4 flex items-center justify-center">
            <div className="w-32 h-32 border-2 border-gray-400 rounded-full bg-gray-200"></div>
          </div>
          <div className="border border-gray-300 p-4 bg-gray-50">
            <p className="text-gray-700 text-sm mb-3">
              "Welcome to the AI Lab. I'll guide you through how our orchestration platform 
              coordinates multiple agents to deliver seamless experiences."
            </p>
            <p className="text-gray-500 text-xs">
              — AI Lab Assistant
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}