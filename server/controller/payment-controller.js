import { v4 as uuid } from 'uuid';
import PaytmChecksum from "paytmchecksum";
import {IncomingForm} from 'formidable';
import https from 'https';

export const addPaymentGateway = async (req, res) => {
    try {

        const params = {
            MID: process.env.PAYTM_MID,
            WEBSITE: process.env.PAYTM_WEBSITE,
            CHANNEL_ID: process.env.PAYTM_CHANNEL_ID,
            INDUSTRY_TYPE_ID: process.env.PAYTM_INDUSTRY_TYPE_ID,
            ORDER_ID: uuid(),
            CUST_ID: process.env.PAYTM_CUST_ID,
            TXN_AMOUNT: '100',
            CALLBACK_URL: 'http://localhost:8000/callback',
            EMAIL: 'projectforinterview@gmail.com',
            MOBILE_NO: '1234567890'
        };

        const checksum = await PaytmChecksum.generateSignature(
            params,
            process.env.PAYTM_MERCHANT_KEY
        );

        res.status(200).json({
            ...params,
            CHECKSUMHASH: checksum
        });

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
};

export const paymentResponse = (request, response) => {

    const form = new formidable.IncomingForm();
    const paytmCheckSum = request.body.CHECKSUMHASH;
    delete request.body.CHECKSUMHASH;

    const isVerifySignature = paytmchecksum.verifySignature(request.body, 'bKMfNxPPf_QdZppa', paytmCheckSum);
    if (isVerifySignature) {
        let paytmParams = {};
        paytmParams["MID"] = request.body.MID;
        paytmParams["ORDERID"] = request.body.ORDERID;

        paytmchecksum.generateSignature(paytmParams, 'bKMfNxPPf_QdZppa').then(function (checksum) {

            paytmParams["CHECKSUMHASH"] = checksum;

            const post_data = JSON.stringify(paytmParams);

            const options = {
                hostname: 'securegw-stage.paytm.in',
                port: 443,
                path: '/order/status',
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Content-Length': post_data.length
                }
            };

            let res = "";
            const post_req = https.request(options, function (post_res) {
                post_res.on('data', function (chunk) {
                    res += chunk;
                });

                post_res.on('end', function () {
                    let result = JSON.parse(res);
                    console.log(result);
                    response.redirect(`http://localhost:3000/`)
                });
            });
            post_req.write(post_data);
            post_req.end();
        });
    } else {
        console.log("Checksum Mismatched");
    }
}