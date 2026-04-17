import { Linking, Platform } from 'react-native';

export const useSMS = () => {
  const sendSMSToStudents = async (students: { phone: string; message: string }[]) => {
    for (const student of students) {
      if (!student.phone) continue;
      
      const separator = Platform.OS === 'ios' ? '&' : '?';
      const url = `sms:${student.phone}${separator}body=${encodeURIComponent(student.message)}`;
      
      try {
        await Linking.openURL(url);
        // Wait 5 seconds before the next one to avoid block/spam filter
        await new Promise(resolve => setTimeout(resolve, 5000));
      } catch (error) {
        console.error('Failed to send SMS to', student.phone, error);
      }
    }
  };

  return { sendSMSToStudents };
};
