// useState luu trang thai dang o man hinh auth hay EventHub.
import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { events } from './src/data/events';
import HomeScreen from './src/screens/HomeScreen';
import AuthScreen from './src/screens/AuthScreen';
import RegisterScreen from './src/screens/RegisterScreen';
import ForgotPasswordScreen from './src/screens/ForgotPasswordScreen';
import SearchScreen from './src/screens/SearchScreen';
import NotificationsScreen from './src/screens/NotificationsScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import CalendarScreen from './src/screens/CalendarScreen';
import SavedEventsScreen from './src/screens/SavedEventsScreen';
import EventDetailScreen from './src/screens/EventDetailScreen';
import TicketBookingScreen from './src/screens/TicketBookingScreen';
import PersonalInfoScreen from './src/screens/PersonalInfoScreen';
import MyTicketsScreen from './src/screens/MyTicketsScreen';
import SettingsScreen from './src/screens/SettingsScreen';
import HelpCenterScreen from './src/screens/HelpCenterScreen';

const INITIAL_NOTIFICATIONS = [
  { id: 1, eventId: 1, title: 'Your event starts soon', message: 'International Band Music Concert starts tomorrow.', time: '10 min ago', unread: true },
  { id: 2, eventId: 2, title: 'New event recommendation', message: 'Tech Future Conference may interest you.', time: '2 hours ago', unread: true },
  { id: 3, eventId: null, title: 'Welcome to EventHub', message: 'Complete your profile to get better recommendations.', time: 'Yesterday', unread: false },
];

const INITIAL_USER = {
  name: 'Ashly Sajem',
  email: 'ashly@example.com',
  phone: '+84 912 345 678',
  city: 'Ho Chi Minh City',
  bio: 'Music & tech event enthusiast.',
};

// App la component goc, noi ket hop man hinh va cac cau hinh toan ung dung.
export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authPage, setAuthPage] = useState('login');
  const [currentScreen, setCurrentScreen] = useState('home');
  const [previousScreen, setPreviousScreen] = useState('home');
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [savedEvents, setSavedEvents] = useState([]);
  const [bookedTickets, setBookedTickets] = useState([]);
  const [nextTicketNumber, setNextTicketNumber] = useState(1001);
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [user, setUser] = useState(INITIAL_USER);
  const [settings, setSettings] = useState({
    pushNotifications: true,
    eventReminders: true,
    emailUpdates: false,
  });

  const unreadCount = notifications.filter((item) => item.unread).length;
  const totalBookedTickets = bookedTickets.reduce((sum, ticket) => sum + ticket.quantity, 0);

  const completeAuthentication = (profilePatch) => {
    if (profilePatch?.name || profilePatch?.email) {
      setUser((current) => ({ ...current, ...profilePatch }));
    }
    setCurrentScreen('home');
    setIsAuthenticated(true);
  };

  const toggleSaved = (eventId) =>
    setSavedEvents((current) =>
      current.includes(eventId) ? current.filter((id) => id !== eventId) : [...current, eventId],
    );

  const navigateToEvent = (event) => {
    setPreviousScreen(currentScreen);
    setSelectedEvent(event);
    setCurrentScreen('detail');
  };

  const handleBookTickets = (event, quantity) => {
    const newTicket = {
      id: Date.now(),
      code: `EH-${nextTicketNumber}`,
      eventId: event.id,
      title: event.title,
      date: event.date,
      time: event.time,
      place: event.place,
      quantity,
      total: quantity * 25,
    };
    setNextTicketNumber((num) => num + 1);
    setBookedTickets((current) => [newTicket, ...current]);
    setNotifications((current) => [
      {
        id: Date.now() + 1,
        eventId: event.id,
        title: 'Ticket booking confirmed',
        message: `${quantity} ticket${quantity > 1 ? 's' : ''} booked for ${event.title} (${newTicket.code}).`,
        time: 'Just now',
        unread: true,
      },
      ...current,
    ]);
    setCurrentScreen('myTickets');
  };

  const handleCancelTicket = (ticketId) => {
    setBookedTickets((current) => current.filter((ticket) => ticket.id !== ticketId));
  };

  const handleMarkAllRead = () => {
    setNotifications((current) => current.map((item) => ({ ...item, unread: false })));
  };

  const handlePressNotification = (notification) => {
    setNotifications((current) =>
      current.map((item) => (item.id === notification.id ? { ...item, unread: false } : item)),
    );
    if (notification.eventId) {
      const targetEvent = events.find((item) => item.id === notification.eventId);
      if (targetEvent) {
        navigateToEvent(targetEvent);
      }
    }
  };

  const renderAuthenticatedScreen = () => {
    switch (currentScreen) {
      case 'search':
        return <SearchScreen onNavigate={setCurrentScreen} onOpenEvent={navigateToEvent} unreadCount={unreadCount} />;
      case 'notifications':
        return (
          <NotificationsScreen
            onNavigate={setCurrentScreen}
            notifications={notifications}
            onMarkAllRead={handleMarkAllRead}
            onPressNotification={handlePressNotification}
          />
        );
      case 'profile':
        return (
          <ProfileScreen
            onNavigate={setCurrentScreen}
            onLogout={() => { setIsAuthenticated(false); setAuthPage('login'); }}
            user={user}
            onUpdateUser={(patch) => setUser((current) => ({ ...current, ...patch }))}
            savedCount={savedEvents.length}
            joinedCount={totalBookedTickets}
            unreadCount={unreadCount}
          />
        );
      case 'calendar':
        return (
          <CalendarScreen
            onNavigate={setCurrentScreen}
            onOpenEvent={navigateToEvent}
            bookedTickets={bookedTickets}
            unreadCount={unreadCount}
          />
        );
      case 'saved':
        return (
          <SavedEventsScreen
            savedEvents={savedEvents}
            onToggleSaved={toggleSaved}
            onNavigate={setCurrentScreen}
            onOpenEvent={navigateToEvent}
            unreadCount={unreadCount}
          />
        );
      case 'detail':
        return (
          <EventDetailScreen
            event={selectedEvent}
            isSaved={Boolean(selectedEvent && savedEvents.includes(selectedEvent.id))}
            onToggleSaved={toggleSaved}
            onBook={() => setCurrentScreen('booking')}
            onBack={() => setCurrentScreen(previousScreen === 'detail' || previousScreen === 'booking' ? 'home' : previousScreen)}
          />
        );
      case 'booking':
        return (
          <TicketBookingScreen
            event={selectedEvent}
            onBack={() => setCurrentScreen('detail')}
            onBooked={handleBookTickets}
          />
        );
      case 'personalInfo':
        return (
          <PersonalInfoScreen
            user={user}
            onSave={(patch) => setUser((current) => ({ ...current, ...patch }))}
            onBack={() => setCurrentScreen('profile')}
          />
        );
      case 'myTickets':
        return (
          <MyTicketsScreen
            tickets={bookedTickets}
            onCancelTicket={handleCancelTicket}
            onOpenEvent={navigateToEvent}
            onExplore={() => setCurrentScreen('home')}
            onBack={() => setCurrentScreen('profile')}
          />
        );
      case 'settings':
        return (
          <SettingsScreen
            settings={settings}
            onChangeSettings={setSettings}
            onClearSaved={() => setSavedEvents([])}
            onBack={() => setCurrentScreen('profile')}
          />
        );
      case 'helpCenter':
        return <HelpCenterScreen onBack={() => setCurrentScreen('profile')} />;
      default:
        return (
          <HomeScreen
            onNavigate={setCurrentScreen}
            savedEvents={savedEvents}
            onToggleSaved={toggleSaved}
            onOpenEvent={navigateToEvent}
            user={user}
            unreadCount={unreadCount}
          />
        );
    }
  };

  return (
    <SafeAreaProvider>
      {isAuthenticated ? (
        renderAuthenticatedScreen()
      ) : authPage === 'register' ? (
        <RegisterScreen onAuthenticated={completeAuthentication} onBackToLogin={() => setAuthPage('login')} />
      ) : authPage === 'forgot' ? (
        <ForgotPasswordScreen onBackToLogin={() => setAuthPage('login')} />
      ) : (
        <AuthScreen
          onAuthenticated={completeAuthentication}
          onSignUp={() => setAuthPage('register')}
          onForgotPassword={() => setAuthPage('forgot')}
        />
      )}
      <StatusBar style="dark" />
    </SafeAreaProvider>
  );
}
