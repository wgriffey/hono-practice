import * as cdk from 'aws-cdk-lib';
import * as lambda from 'aws-cdk-lib/aws-lambda';
import { NodejsFunction } from 'aws-cdk-lib/aws-lambda-nodejs';
import { Construct } from 'constructs';
// import * as sqs from 'aws-cdk-lib/aws-sqs';

export class HonoPracticeStack extends cdk.Stack {
    constructor(scope: Construct, id: string, props?: cdk.StackProps) {
        super(scope, id, props);

        const fn = new NodejsFunction(this, 'lambda', {
            entry: 'lambda/index.ts',
            handler: 'handler',
            runtime: lambda.Runtime.NODEJS_LATEST,
        });
        const fnUrl = fn.addFunctionUrl({
            authType: lambda.FunctionUrlAuthType.NONE,
        });
        new cdk.CfnOutput(this, 'lambdaUrl', {
            value: fnUrl.url!,
        });
    }
}
