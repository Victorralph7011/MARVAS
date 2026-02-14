
import { useState, useEffect } from 'react';
import { db, auth } from '../firebase/config';
import {
  collection,
  addDoc,
  query,
  orderBy,
  onSnapshot,
  serverTimestamp,
  doc,
  getDoc,
  setDoc
} from 'firebase/firestore';
import { getMarvasResponse } from '../services/marvasAPI';

export const useChat = (chatId) => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  // 1. Listen for real-time updates from Firestore
  useEffect(() => {
    if (!chatId) return;

    // Connects to the specific message sub-collection in your database
    const messagesRef = collection(db, 'chats', chatId, 'messages');
    const q = query(messagesRef, orderBy('createdAt', 'asc'));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const msgs = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setMessages(msgs);
    });

    return () => unsubscribe();
  }, [chatId]);

  // 2. Function to send a message
  const sendMessage = async (text) => {
    if (!text.trim() || !chatId) return;

    setLoading(true);
    const messagesRef = collection(db, 'chats', chatId, 'messages');

    try {
      // 0. Ensure Chat Metadata Exists (for History)
      const chatDocRef = doc(db, 'chats', chatId);
      const chatDoc = await getDoc(chatDocRef);

      if (!chatDoc.exists()) {
        await setDoc(chatDocRef, {
          title: text.slice(0, 30) + (text.length > 30 ? '...' : ''),
          userId: auth.currentUser?.uid,
          createdAt: serverTimestamp()
        });
      }

      // A. Save USER message to Firestore
      await addDoc(messagesRef, {
        text,
        sender: 'user',
        createdAt: serverTimestamp(),
        userId: auth.currentUser?.uid
      });

      // B. Get AI response from your service
      const aiResponse = await getMarvasResponse(text);

      // C. Save MARVAS response to Firestore
      await addDoc(messagesRef, {
        text: aiResponse,
        sender: 'marvas',
        createdAt: serverTimestamp()
      });

    } catch (error) {
      console.error("Transmission Error:", error);
    } finally {
      setLoading(false);
    }
  };

  return { messages, sendMessage, loading };
};