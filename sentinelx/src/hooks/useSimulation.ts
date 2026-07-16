import { useRef } from 'react';
import { useSentinelStore } from '@/store/useSentinelStore';
import { v4 as uuidv4 } from 'uuid';

export const useSimulation = () => {
    const {
        addTimelineEvent,
        updateSessionState,
        triggerPredictionUpdate,
        triggerAutoResponse,
        setThreatLevel,
        openInvestigation,
        resetDemo
    } = useSentinelStore();

    const isRunningRef = useRef(false);

    const simulateExecutiveDemo = () => {
        if (isRunningRef.current) return;
        isRunningRef.current = true;

        // Reset state
        resetDemo();

        // 12:41:10 PM - Login from Moscow
        setTimeout(() => {
            addTimelineEvent({
                id: uuidv4(),
                timestamp: '12:41:10 PM',
                title: 'Login attempt',
                description: 'Login from Moscow, Russia',
                type: 'auth',
                isAnomaly: true
            });
            updateSessionState({
                location: 'Moscow, Russia',
                loginTime: '12:41:10 PM',
                sessionLength: '0 sec',
                deviationScore: 35,
                status: 'ANOMALOUS LOCATION'
            });
            setThreatLevel(35, 'MEDIUM', 'Suspicious Login Location', 'Foreign IP Address');
        }, 500);

        // 12:41:18 PM - Unknown Device Registered
        setTimeout(() => {
            addTimelineEvent({
                id: uuidv4(),
                timestamp: '12:41:18 PM',
                title: 'Device Registration',
                description: 'Unknown iPhone Registered',
                type: 'device',
                isAnomaly: true
            });
            updateSessionState({
                device: 'Unknown iPhone',
                sessionLength: '8 sec',
                deviationScore: 65,
                status: 'BEHAVIORAL DRIFT DETECTED'
            });
            setThreatLevel(65, 'HIGH', 'Unrecognized Device Login', 'Session cookie validation failed');
        }, 2000);

        // 12:41:32 PM - Password Reset Attempt
        setTimeout(() => {
            addTimelineEvent({
                id: uuidv4(),
                timestamp: '12:41:32 PM',
                title: 'Security Setting Changed',
                description: 'Password Reset Attempt',
                type: 'security',
                isAnomaly: true
            });
            updateSessionState({
                sessionLength: '22 sec',
                typingSpeed: 132, // Fast copy-paste like
                deviationScore: 82,
                status: 'SEVERE BEHAVIORAL DRIFT'
            });
            setThreatLevel(82, 'CRITICAL', 'Likely Account Takeover Attack', 'Foreign device attempting security changes');
            triggerPredictionUpdate();
        }, 4000);

        // 12:41:55 PM - New Beneficiary Added
        setTimeout(() => {
            addTimelineEvent({
                id: uuidv4(),
                timestamp: '12:41:55 PM',
                title: 'Beneficiary Added',
                description: 'New Beneficiary Added',
                type: 'transaction',
                isAnomaly: true
            });
            updateSessionState({ sessionLength: '45 sec' });
            setThreatLevel(92, 'CRITICAL', 'Likely Account Takeover Attack', 'High-risk pre-transaction setup');
        }, 6000);

        // 12:42:02 PM - Transfer ₹4,948
        setTimeout(() => {
            addTimelineEvent({
                id: uuidv4(),
                timestamp: '12:42:02 PM',
                title: 'Transfer Processing',
                description: 'Fund transfer to new beneficiary',
                type: 'transaction',
                isAnomaly: true,
                amount: 4948,
                status: 'PENDING'
            });
            updateSessionState({ sessionLength: '52 sec', transactionTemp: 4948 });
        }, 7500);

        // 12:42:26 PM - Transfer ₹668
        setTimeout(() => {
            addTimelineEvent({
                id: uuidv4(),
                timestamp: '12:42:26 PM',
                title: 'Transfer Processing',
                description: 'Secondary fund transfer attempt',
                type: 'transaction',
                isAnomaly: true,
                amount: 668,
                status: 'PENDING'
            });
        }, 9000);

        // 12:42:34 PM - Transfer ₹575
        setTimeout(() => {
            addTimelineEvent({
                id: uuidv4(),
                timestamp: '12:42:34 PM',
                title: 'Transfer Processing',
                description: 'Tertiary fund transfer attempt (velocity spike)',
                type: 'transaction',
                isAnomaly: true,
                amount: 575,
                status: 'BLOCKED'
            });
        }, 10500);

        // 12:42:40 PM - CyberDNA Detection Triggered
        setTimeout(() => {
            addTimelineEvent({
                id: uuidv4(),
                timestamp: '12:42:40 PM',
                title: 'AI Intercept',
                description: 'CyberDNA Detection Triggered',
                type: 'alert',
                isAnomaly: true
            });
            setThreatLevel(98.4, 'CRITICAL', 'Confirmed Account Takeover Attack', 'Foreign device using compromised credentials');
            updateSessionState({ deviationScore: 98 });
        }, 12000);

        // 12:42:42 PM - Auto Freeze Executed
        setTimeout(() => {
            addTimelineEvent({
                id: uuidv4(),
                timestamp: '12:42:42 PM',
                title: 'Defense Mechanism',
                description: 'Auto Freeze Executed',
                type: 'security',
                isAnomaly: false
            });
            triggerAutoResponse();
        }, 13000);

        // 12:42:45 PM - Security Team Alerted
        setTimeout(() => {
            addTimelineEvent({
                id: uuidv4(),
                timestamp: '12:42:45 PM',
                title: 'Escalation',
                description: 'Security Team Alerted',
                type: 'alert',
                isAnomaly: false
            });
            isRunningRef.current = false;
        }, 14500);
    };

    return { simulateExecutiveDemo };
};
