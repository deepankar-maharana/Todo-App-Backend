import jwt from 'jsonwebtoken';
import { userTokenPayloadSchema } from '../validation/token.validation.js'



export async function generateToken(payload) {

    const validationResult = await userTokenPayloadSchema.safeParseAsync(payload);

    if (validationResult.error) {
        return {error: `Invalid payload`};
    };

    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '1h' });

    return token;

};


export async function validateUserToken(token){
    try {
        const payload=jwt.verify(token,process.env.JWT_SECRET);

       const validationResult=await userTokenPayloadSchema.safeParseAsync(payload);

       if(validationResult.error){
        return null;
       }

       

       return validationResult.data;
       
        
    } catch (error) {
        return null;
        
    }
}
