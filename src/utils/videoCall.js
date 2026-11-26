import toast from 'react-hot-toast';

/**
 * Open permanent, unlimited-time Jitsi video call in a dedicated clean window.
 * This completely bypasses the 5-minute embedded iframe trial limit on meet.jit.si.
 */
export const openUnlimitedVideoCall = (roomLinkOrName, title = 'Video Call', peerName = '') => {
    if (!roomLinkOrName) {
        toast.error('Meeting room not found.');
        return;
    }

    const jaasAppId = process.env.NEXT_PUBLIC_JAAS_APP_ID || '';
    let cleanRoomName = String(roomLinkOrName).trim();

    if (cleanRoomName.includes('meet.jit.si/')) {
        cleanRoomName = cleanRoomName.split('meet.jit.si/')[1].split('?')[0].split('#')[0];
    } else if (cleanRoomName.includes('8x8.vc/')) {
        const parts = cleanRoomName.split('8x8.vc/')[1].split('/');
        cleanRoomName = parts[parts.length - 1].split('?')[0].split('#')[0];
    } else {
        cleanRoomName = cleanRoomName.replace(/[^a-zA-Z0-9-_]/g, '-');
    }

    const finalUrl = jaasAppId
        ? `https://8x8.vc/${jaasAppId}/${cleanRoomName}`
        : `https://meet.jit.si/${cleanRoomName}#config.prejoinPageEnabled=false`;

    const width = Math.min(1280, (typeof window !== 'undefined' && window.screen?.availWidth) || 1200);
    const height = Math.min(840, (typeof window !== 'undefined' && window.screen?.availHeight) || 800);
    const left = typeof window !== 'undefined' ? Math.max(0, (window.screen.width - width) / 2) : 0;
    const top = typeof window !== 'undefined' ? Math.max(0, (window.screen.height - height) / 2) : 0;

    if (typeof window !== 'undefined') {
        const win = window.open(
            finalUrl,
            `ConnectAlum_Room_${cleanRoomName}`,
            `width=${width},height=${height},top=${top},left=${left},toolbar=no,menubar=no,scrollbars=yes,resizable=yes`
        );

        if (win) {
            win.focus();
            toast.success(`🚀 Launched unlimited video call${peerName ? ` with ${peerName}` : ''}!`, { duration: 4000 });
        } else {
            // In case popup blocker was active, fallback to new tab
            window.open(finalUrl, '_blank');
            toast.success(`🚀 Video call opened in new tab!`, { duration: 4000 });
        }
    }
};
