const userRepository = require('../repositories/userRepository');
// const bcrypt = require('bcrypt');
// const jwt = require('jsonwebtoken');
//
class UserService {
//     async getAllUsers() {
//         return await userRepository.findAll();
//     }
//
//     async getUserById(id) {
//         return await userRepository.findById(id);
//     }
//
//     async createUser(userData) {
//         // Check if email or username already exists
//         const emailExists = await userRepository.findByEmail(userData.email);
//         if (emailExists) {
//             throw new Error('Email already in use');
//         }
//
//         const usernameExists = await userRepository.findByUsername(userData.userName);
//         if (usernameExists) {
//             throw new Error('Username already taken');
//         }
//
//         // Hash password
//         userData.password = await bcrypt.hash(userData.password, 10);
//         return await userRepository.create(userData);
//     }
//
//     async updateUser(id, userData) {
//         if (userData.password) {
//             userData.password = await bcrypt.hash(userData.password, 10);
//         }
//         return await userRepository.update(id, userData);
//     }
//
//     async deleteUser(id) {
//         return await userRepository.delete(id);
//     }
//
//     async authenticate(email, password) {
//         const user = await userRepository.findByEmail(email);
//         if (!user) {
//             throw new Error('User not found');
//         }
//
//         const isMatch = await bcrypt.compare(password, user.password);
//         if (!isMatch) {
//             throw new Error('Invalid credentials');
//         }
//
//         // Create token
//         const token = jwt.sign(
//             { id: user.id, email: user.email },
//             process.env.JWT_SECRET,
//             { expiresIn: '1h' }
//         );
//
//         return {
//             user: {
//                 id: user.id,
//                 name: user.name,
//                 email: user.email,
//                 userName: user.userName
//             },
//             token
//         };
//     }
}

 module.exports = new UserService();