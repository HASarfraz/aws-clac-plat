import * as cdk from 'aws-cdk-lib/core';
// import {aws_sqs as sqs} from 'aws-cdk-lib';
import { Construct } from 'constructs';

class DataStack extends cdk.Stack {
  constructor(scope:Construct, id: string, props?:cdk.StackProps) {
    super(scope, id, props);

    // Future resources:
    // - S3 results bucket
    // - KMS encryption key
    // - RDS PostgreSQL
    // - RDS Proxy
    // - Secrets Manager

  }
}

export default DataStack;
