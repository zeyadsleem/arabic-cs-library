---
title: "S3 client and pre-signed URLs (عميل S3 والروابط الموقّعة مسبقًا)"
lang: ar
source: "https://www.youtube.com/watch?v=ANSO2Y9szJI&t=300s"
---

## Why a signed link? (لماذا رابط موقّع؟)

الملف لا يمرّ عبر الخادم عند التنزيل. العميل يطلب من الخادم رابطًا، والخادم يوقّعه بمفتاحه السري ويرسله، ثم ينزّل العميل الملف من التخزين مباشرةً. الفائدة أنّ الخادم لا يحمل بايتات الملفات، وأنّ الرابط صالح لساعة واحدة فقط ولا يُخزَّن.

## The storage client (عميل التخزين)

البنية `AWS` تحمل عميل S3، ودالة الإنشاء تبني الإعداد من إعدادات الخادم:

```go
package aws

import (
	"context"

	"github.com/aws/aws-sdk-go-v2/aws"
	"github.com/aws/aws-sdk-go-v2/config"
	"github.com/aws/aws-sdk-go-v2/credentials"
	"github.com/sriniously/tasker/internal/server"
)

type AWS struct {
	S3 *S3Client
}

func NewAWS(server *server.Server) (*AWS, error) {
	awsConfig := server.Config.AWS

	configOptions := []func(*config.LoadOptions) error{
		config.WithRegion(awsConfig.Region),
		config.WithCredentialsProvider(credentials.NewStaticCredentialsProvider(
			awsConfig.AccessKeyID,
			awsConfig.SecretAccessKey,
			"",
		)),
	}

	// Add custom endpoint if provided (for S3-compatible services like Sevalla)
	if awsConfig.EndpointURL != "" {
		configOptions = append(configOptions, config.WithEndpointResolverWithOptions(
			aws.EndpointResolverWithOptionsFunc(func(service, region string,
				options ...interface{},
			) (aws.Endpoint, error) {
				return aws.Endpoint{
					URL:           awsConfig.EndpointURL,
					SigningRegion: awsConfig.Region,
				}, nil
			}),
		))
	}

	cfg, err := config.LoadDefaultConfig(context.TODO(), configOptions...)
	if err != nil {
		return nil, err
	}

	return &AWS{
		S3: NewS3Client(server, cfg),
	}, nil
}
```

قسمان يستحقّان الانتباه. الأول **بيانات الاعتماد**: المفتاح والسري يأتيان من الإعدادات (متغيّرات البيئة) لا من الكود. والثاني **نقطة النهاية المخصّصة**: المشروع لا يستخدم AWS فعلًا بل تخزينًا متوافقًا معه، فيُضاف `WithEndpointResolverWithOptions` ليوجّه الـ SDK إلى عنوان آخر مع توقيع للمنطقة نفسها.

![منصّة Scalar وفيها نقطة الحصول على رابط تنزيل موقّع، مع رمز الدخول في الترويسة ومعرّفَي المهمة والمرفق](/images/go-tasker/part3--s3-presigned-urls--scalar-download-url.webp)

## Upload (الرفع)

```go
func (s *S3Client) UploadFile(ctx context.Context, bucket string, fileName string, file io.Reader) (string, error) {
	fileKey := fmt.Sprintf("%s_%d", fileName, time.Now().Unix())

	var buffer bytes.Buffer
	_, err := io.Copy(&buffer, file)
	if err != nil {
		return "", fmt.Errorf("failed to read file: %w", err)
	}

	_, err = s.client.PutObject(ctx, &s3.PutObjectInput{
		Bucket:      aws.String(bucket),
		Key:         aws.String(fileKey),
		Body:        bytes.NewReader(buffer.Bytes()),
		ContentType: aws.String(http.DetectContentType(buffer.Bytes())),
	})
	if err != nil {
		return "", fmt.Errorf("failed to upload file to S3: %w", err)
	}

	return fileKey, nil
}
```

هنا تفصيلان:

**المفتاح ليس اسم الملف.** `fileKey` هو الاسم زائد الطابع الزمني. لو كان الاسم وحده، لرفع مستخدمان ملفًا باسم `report.pdf` لدهس الثاني الأول.

**`http.DetectContentType`** يقرأ أول البايتات ويعطي النوع الحقيقي. لا يُعتمد على النوع الذي يرسله العميل، لأنّه ادّعاء لا يقين.

والقراءة إلى `bytes.Buffer` أولًا ضرورية: الـ SDK يحتاج طول المحتوى للتوقيع، والبثّ المباشر من الشبكة لا يعطي طولًا معروفًا مسبقًا.

## The signed link (الرابط الموقّع)

```go
func (s *S3Client) CreatePresignedUrl(ctx context.Context, bucket string, objectKey string) (string, error) {
	presignClient := s3.NewPresignClient(s.client)

	expiration := time.Minute * 60

	presignedUrl, err := presignClient.PresignGetObject(ctx,
		&s3.GetObjectInput{
			Bucket: aws.String(bucket),
			Key:    aws.String(objectKey),
		},
		s3.WithPresignExpires(expiration))
	if err != nil {
		return "", err
	}

	return presignedUrl.URL, nil
}
```

`PresignGetObject` تُنتج رابطًا يحمل توقيعًا صالحًا لساعة (`time.Minute * 60`). بعدها لا يحتاج العميل أي رمز دخول: الرابط نفسه هو الإذن، وهو إذن محدود بملف واحد ومدة واحدة.

## References (المراجع)

- [فيديو الفصل: عميل S3 والروابط الموقّعة مسبقًا](https://www.youtube.com/watch?v=ANSO2Y9szJI&t=300s)
- [مستودع الدورة على GitHub](https://github.com/sriniously/tasker/tree/main)
- [توثيق Go الرسمي](https://go.dev/doc/)

---

> هذا الدرس شرحٌ عربيٌّ مُعَدّ عن فصل «S3 client and pre-signed URLs» من دورة إدارة المهام بلغة Go؛ والشيفرة فيه من مستودع الدورة، والترجمة غير رسمية وحقوق العمل الأصلي محفوظة لصاحبه ولقناته.
