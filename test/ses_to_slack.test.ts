import * as cdk from 'aws-cdk-lib'
import { Template } from 'aws-cdk-lib/assertions'
import { test } from 'vitest'
import * as SesToSlack from '../lib/ses_to_slack-stack'

test('Stack', () => {
  const app = new cdk.App()
  // WHEN
  const stack = new SesToSlack.SesToSlackStack(app, 'MyTestStack')
  // THEN
  const template = Template.fromStack(stack)
  template.resourceCountIs('AWS::SES::ReceiptRule', 1)
  template.hasResourceProperties('AWS::S3::Bucket', {
    LifecycleConfiguration: {
      Rules: [
        {
          ExpirationInDays: 30,
          NoncurrentVersionExpiration: {
            NoncurrentDays: 7,
          },
          Status: 'Enabled',
        },
      ],
    },
    PublicAccessBlockConfiguration: {
      BlockPublicAcls: true,
      BlockPublicPolicy: true,
      IgnorePublicAcls: true,
      RestrictPublicBuckets: true,
    },
    BucketEncryption: {
      ServerSideEncryptionConfiguration: [
        { ServerSideEncryptionByDefault: { SSEAlgorithm: 'AES256' } },
      ],
    },
    VersioningConfiguration: {
      Status: 'Enabled',
    },
  })
  template.hasResourceProperties('AWS::S3::Bucket', {
    LifecycleConfiguration: {
      Rules: [
        {
          ExpirationInDays: 90,
          NoncurrentVersionExpiration: {
            NoncurrentDays: 7,
          },
          Status: 'Enabled',
        },
      ],
    },
    PublicAccessBlockConfiguration: {
      BlockPublicAcls: true,
      BlockPublicPolicy: true,
      IgnorePublicAcls: true,
      RestrictPublicBuckets: true,
    },
    BucketEncryption: {
      ServerSideEncryptionConfiguration: [
        { ServerSideEncryptionByDefault: { SSEAlgorithm: 'AES256' } },
      ],
    },
    VersioningConfiguration: {
      Status: 'Enabled',
    },
  })
  template.hasResourceProperties('AWS::Lambda::Function', {
    Runtime: 'nodejs24.x',
  })
})
