import { GoogleSignin, statusCodes } from '@react-native-google-signin/google-signin';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getExpireTime } from '../config/authConfig';
import * as jwtImport from "react-native-pure-jwt";
import { removeToken } from '../utils/storage';

const jwt = (jwtImport as any).default ?? jwtImport;
const SECRET_KEY = "Secret-Key-dong";

GoogleSignin.configure({
  webClientId: '719852790548-35r9lvb3gaos2qor2h32tmq9pavou6fr.apps.googleusercontent.com',
  offlineAccess: false,
  scopes: ['email', 'profile'],
});

export async function signInWithGoogle() {
  const now = Date.now();
  const expired = getExpireTime();
    
  try {
    await GoogleSignin.hasPlayServices();
    const userInfo = await GoogleSignin.signIn();

    console.log('User Info:', userInfo);
    const payload = {
      email: userInfo.data?.user.email,
      iat: now,
      exp: expired,
    };

    await AsyncStorage.setItem('user', JSON.stringify(userInfo));
    return await jwt.sign(payload, SECRET_KEY, { alg: "HS256" });

  } catch (error: any) {
    if (error.code === statusCodes.SIGN_IN_CANCELLED) {
      console.log('User cancelled the login');
    } else if (error.code === statusCodes.IN_PROGRESS) {
      console.log('Login in progress');
    } else {
      console.error('Google Sign-In Error:', error);
    }
    return null;
  }
}

export async function signOutFromGoogle() {
  try {
    await GoogleSignin.revokeAccess();
    await GoogleSignin.signOut();
    await removeToken();
    console.log('Google sign-out success');
  } catch (err) {
    console.error('Error signing out from Google:', err);
  }
}