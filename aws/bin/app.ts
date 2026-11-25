#!/usr/bin/env node
import * as cdk from 'aws-cdk-lib/core';
import ComputeStack from '../lib/compute-stack';
import DataStack from '../lib/data-stack';
import { getAwsAcc } from '../configs/appConfig'

const env = getAwsAcc();

const app = new cdk.App();
new ComputeStack(app, 'ComputeStack', { env });
new DataStack(app, 'DataStack',{ env });
