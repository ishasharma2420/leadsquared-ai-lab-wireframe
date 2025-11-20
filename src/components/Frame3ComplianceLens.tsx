export function Frame3ComplianceLens({ onNavigate }: { onNavigate?: (frame: number) => void }) {
  return (
    <div className="h-screen bg-gray-50 flex items-center justify-center p-8">
      {/* Background Content (Dimmed) */}
      <div className="absolute inset-0 bg-gray-900 opacity-40"></div>
      
      {/* Underlying UI Mockup (Blurred) */}
      <div className="absolute inset-8 border border-gray-400 bg-white opacity-30 blur-sm">
        <div className="p-6">
          <div className="grid grid-cols-3 gap-4">
            <div className="h-40 border border-gray-300 bg-gray-100"></div>
            <div className="h-40 border border-gray-300 bg-gray-100"></div>
            <div className="h-40 border border-gray-300 bg-gray-100"></div>
          </div>
        </div>
      </div>

      {/* Compliance Overlay */}
      <div className="relative z-10 max-w-2xl w-full border-2 border-gray-900 bg-white shadow-lg">
        {/* Header */}
        <div className="border-b border-gray-300 p-6 flex items-center justify-between bg-gray-50">
          <h2 className="text-gray-900">Why Did AI Take This Action?</h2>
          <button 
            onClick={() => onNavigate?.(2)}
            className="w-8 h-8 border border-gray-400 flex items-center justify-center hover:bg-gray-100 bg-white"
          >
            <span className="text-gray-900">×</span>
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          {/* Consent Verified */}
          <div className="border border-gray-300 p-4 bg-white">
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 border-2 border-gray-900 bg-gray-900 flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-white text-xs">✓</span>
              </div>
              <div className="flex-1">
                <h3 className="text-gray-900 mb-1">Consent Verified</h3>
                <p className="text-sm text-gray-600 mb-2">
                  Patient provided explicit consent to communicate via SMS and email on 11/15/2025 at 9:42 AM
                </p>
                <p className="text-xs text-gray-500">
                  Reference: CONSENT-2025-11-8492 | Stored in: Consent Management DB
                </p>
              </div>
            </div>
          </div>

          {/* PHI Masking Applied */}
          <div className="border border-gray-300 p-4 bg-white">
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 border-2 border-gray-900 bg-gray-900 flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-white text-xs">✓</span>
              </div>
              <div className="flex-1">
                <h3 className="text-gray-900 mb-1">PHI Masking Applied</h3>
                <p className="text-sm text-gray-600 mb-2">
                  Protected Health Information automatically masked in all agent logs and external communications
                </p>
                <p className="text-xs text-gray-500">
                  Policy: HIPAA-PHI-MASK-001 | Applied at: Data Layer
                </p>
              </div>
            </div>
          </div>

          {/* Policy Rule Triggered */}
          <div className="border border-gray-300 p-4 bg-white">
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 border-2 border-gray-900 bg-gray-900 flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-white text-xs">✓</span>
              </div>
              <div className="flex-1">
                <h3 className="text-gray-900 mb-1">Policy Rule Triggered</h3>
                <p className="text-sm text-gray-600 mb-2">
                  No-Show Risk Score (72) exceeded threshold (70). Automated nudge sent per protocol NSP-03
                </p>
                <p className="text-xs text-gray-500">
                  Rule: NSP-03 | Decision Tree: v2.4 | Override: None
                </p>
              </div>
            </div>
          </div>

          {/* Audit Entry Created */}
          <div className="border border-gray-300 p-4 bg-white">
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 border-2 border-gray-900 bg-gray-900 flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-white text-xs">✓</span>
              </div>
              <div className="flex-1">
                <h3 className="text-gray-900 mb-1">Audit Entry Created</h3>
                <p className="text-sm text-gray-600 mb-2">
                  All actions logged with timestamp, agent ID, data accessed, and decision rationale
                </p>
                <p className="text-xs text-gray-500">
                  Audit ID: AUD-2025-11-19-482917 | Retention: 7 years
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-gray-300 p-6 bg-gray-50">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-600">
              All compliance checks passed • HIPAA & GDPR compliant
            </p>
            <button className="border border-gray-400 px-4 py-2 text-sm text-gray-900 bg-white hover:bg-gray-100">
              View Full Audit Trail
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}