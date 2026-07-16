import { create } from 'zustand';

export type TimelineEvent = {
    id: string;
    timestamp: string;
    title: string;
    description: string;
    type: 'auth' | 'device' | 'transaction' | 'security' | 'alert';
    isAnomaly: boolean;
    amount?: number;
    status?: 'PENDING' | 'APPROVED' | 'BLOCKED';
};

export type Prediction = {
    action: string;
    probability: number;
};

export type InvestigationState = {
    isOpen: boolean;
    caseId?: string;
    attackType?: string;
    fraudProbability?: number;
    rootCause?: string;
    confidenceScore?: number;
    lossPrevented?: number;
    affectedAssets?: string[];
    actionsTaken?: string[];
    finalStatus?: string;
};

export interface CyberDNAState {
    // Executive Metrics
    executiveMetrics: {
        threatsPrevented: number;
        fraudAttempts: number;
        accountsProtected: number;
        moneySaved: number;
        avgDetectionTime: number; // in seconds
        aiAccuracy: number;
    };

    // Core Engine
    currentRiskScore: number;
    threatLevel: 'SAFE' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
    verdict: string;
    rootCause: string;

    // Digital Twin
    digitalTwin: {
        location: string;
        device: string;
        avgTransaction: number;
        avgLoginTime: string;
        sessionLength: string;
        typingSpeed: number;
    };

    // Current Session
    currentSession: {
        location: string;
        device: string;
        transactionTemp: number;
        loginTime: string;
        sessionLength: string;
        typingSpeed: number;
        deviationScore: number;
        status: string;
    };

    // Timeline
    timeline: TimelineEvent[];

    // Predictions
    predictions: Prediction[];

    // Investigation
    investigation: InvestigationState;

    // Actions
    autoResponseExecuted: boolean;

    // Stores mutators
    addTimelineEvent: (event: TimelineEvent) => void;
    updateSessionState: (partial: Partial<CyberDNAState['currentSession']>) => void;
    triggerPredictionUpdate: () => void;
    triggerAutoResponse: () => void;
    openInvestigation: (inv: Omit<InvestigationState, 'isOpen'>) => void;
    closeInvestigation: () => void;
    setThreatLevel: (score: number, level: 'SAFE' | 'MEDIUM' | 'HIGH' | 'CRITICAL', verdict: string, rootCause: string) => void;
    resetDemo: () => void;
}

const initialState = {
    executiveMetrics: {
        threatsPrevented: 247,
        fraudAttempts: 93,
        accountsProtected: 18420,
        moneySaved: 124000000,
        avgDetectionTime: 0.8,
        aiAccuracy: 99.1,
    },
    currentRiskScore: 12,
    threatLevel: 'SAFE' as const,
    verdict: 'Normal User Behavior',
    rootCause: 'N/A',
    digitalTwin: {
        location: 'Chennai, India',
        device: 'Samsung Galaxy S24',
        avgTransaction: 500,
        avgLoginTime: '08:30 PM',
        sessionLength: '18 min',
        typingSpeed: 67,
    },
    currentSession: {
        location: 'Chennai, India',
        device: 'Samsung Galaxy S24',
        transactionTemp: 450,
        loginTime: '08:32 PM',
        sessionLength: '4 min',
        typingSpeed: 65,
        deviationScore: 5,
        status: 'TRUSTED SESSION',
    },
    timeline: [],
    predictions: [
        { action: 'Browse Store', probability: 82 },
        { action: 'Add to Cart', probability: 45 },
        { action: 'Logout', probability: 12 },
    ],
    investigation: { isOpen: false },
    autoResponseExecuted: false,
};

export const useSentinelStore = create<CyberDNAState>((set, get) => ({
    ...initialState,

    addTimelineEvent: (event) => set((state) => ({
        timeline: [...state.timeline, event]
    })),

    updateSessionState: (partial) => set((state) => ({
        currentSession: { ...state.currentSession, ...partial }
    })),

    triggerPredictionUpdate: () => set({
        predictions: [
            { action: 'Attempt Password Change', probability: 87 },
            { action: 'Add New Beneficiary', probability: 78 },
            { action: 'Withdraw High Amount', probability: 73 },
            { action: 'Session Hijacking', probability: 65 },
        ]
    }),

    triggerAutoResponse: () => set({ autoResponseExecuted: true }),

    openInvestigation: (inv) => set({
        investigation: { ...inv, isOpen: true }
    }),

    closeInvestigation: () => set({
        investigation: { isOpen: false }
    }),

    setThreatLevel: (score, level, verdict, rootCause) => set({
        currentRiskScore: score,
        threatLevel: level,
        verdict,
        rootCause
    }),

    resetDemo: () => set({ ...initialState })
}));
