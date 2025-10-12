import { GoogleSignin, statusCodes } from '@react-native-google-signin/google-signin';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getExpireTime } from '../config/authConfig';
import * as jwtImport from "react-native-pure-jwt";
import { removeToken } from '../utils/storage';

const jwt = (jwtImport as any).default ?? jwtImport;
const SECRET_KEY = "Secret-Key-dong";

GoogleSignin.configure({
  webClientId: '719852790548-89at7vs8id4e83nniark8pd46nrpel2n.apps.googleusercontent.com',
  offlineAccess: true,
  scopes: ['email', 'profile'],
});

export async function signInWithGoogle() {
  const now = Date.now();
  const expired = getExpireTime();
    
  try {
    await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });
    const response = await GoogleSignin.signIn();

    const user = (response as any).user || (response as any).data?.user || response;


    console.log('User Info:', user);
    const payload = {
      email: user.email,
      iat: now,
      exp: expired,
    };

    await AsyncStorage.setItem('user', JSON.stringify(user));

    const token = await jwt.sign(payload, SECRET_KEY, { alg: 'HS256' });
    await AsyncStorage.setItem('token', token);

    return token;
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