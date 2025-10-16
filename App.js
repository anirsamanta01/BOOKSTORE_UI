import { NavigationContainer } from '@react-navigation/native';
import { AuthProvider } from './src/context/authContext';
import RootNav from './src/components/navigation/RootNav';
import { PostProvider } from './src/context/postContext';

const App = () => {
  return (
    <NavigationContainer>
      <AuthProvider>
        <PostProvider>
          <RootNav />
        </PostProvider>
      </AuthProvider>
    </NavigationContainer>
  );
};

export default App;
