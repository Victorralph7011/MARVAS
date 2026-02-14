import { useState, useEffect } from 'react';
import { db, auth } from '../firebase/config';
import {
    collection,
    query,
    where,
    orderBy,
    onSnapshot,
    doc,
    deleteDoc
} from 'firebase/firestore';

export const useChatList = () => {
    const [chats, setChats] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!auth.currentUser) return;

        const chatsRef = collection(db, 'chats');
        // Query chats for the current user, ordered by newest first
        const q = query(
            chatsRef,
            where('userId', '==', auth.currentUser.uid),
            orderBy('createdAt', 'desc')
        );

        const unsubscribe = onSnapshot(q, (snapshot) => {
            const chatList = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }));
            setChats(chatList);
            setLoading(false);
        });

        return () => unsubscribe();
    }, [auth.currentUser]);

    const deleteChat = async (chatId) => {
        if (!confirm("Are you sure you want to delete this chat?")) return;
        try {
            await deleteDoc(doc(db, 'chats', chatId));
        } catch (error) {
            console.error("Error deleting chat:", error);
        }
    };

    return { chats, loading, deleteChat };
};
