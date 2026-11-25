import * as cdk from 'aws-cdk-lib/core';
import * as sqs from 'aws-cdk-lib/aws-sqs';
import * as sns from 'aws-cdk-lib/aws-sns'
import * as subscriptions from 'aws-cdk-lib/aws-sns-subscriptions';
import { Construct } from 'constructs';

class ComputeStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    const deadLetterQueue = new sqs.Queue(this, 'DeadLetterQueue', {
      retentionPeriod: cdk.Duration.days(14), 
      encryption: sqs.QueueEncryption.SQS_MANAGED
    })

    const workerQueue = new sqs.Queue(this, 'WorkerQueue', {

      visibilityTimeout: cdk.Duration.seconds(30),
      retentionPeriod: cdk.Duration.days(7),
      encryption: sqs.QueueEncryption.SQS_MANAGED,

      deadLetterQueue: {
        queue: deadLetterQueue,
        maxReceiveCount:7
      }
    })
    
    const calcTopic = new sns.Topic(this, 'CalcTopic', {
      displayName: 'Calculator Processing Events'
    })

    calcTopic.addSubscription(new subscriptions.SqsSubscription(workerQueue))

  }
}

export default ComputeStack;
