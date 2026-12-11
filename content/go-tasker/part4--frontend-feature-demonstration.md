---
title: "Frontend feature demonstration (استعراض الميزات في الواجهة)"
lang: ar
source: "https://www.youtube.com/watch?v=wdoIff5GjFc&t=111s"
---

## From the interface, not from Scalar (من الواجهة لا من Scalar)

كل ما بُني حتى الآن اختُبر في Scalar بنداءات مباشرة. الآن يُختبر كما يفعل المستخدم: تسجيل دخول بـ Google عبر Clerk، ثم لوحة إحصاءات تعرض عدد المهام المنشأة والنشطة والمتأخرة والمكتملة، ثم صفحة المهام.

وما يستحقّ التوقّف أن كل الأرقام في اللوحة تأتي من استعلام الإحصاءات الذي كتبناه في المستودع، وكل صفّ في القائمة من استعلام القائمة المصفّحة. الواجهة لا تحسب شيئًا بنفسها.

## Attachments in the interface (المرفقات في الواجهة)

هذا هو المكوّن الذي يعرض مرفقات مهمة:

```tsx
export function TodoAttachments({
  todoId,
  attachments,
  disabled = false,
}: TodoAttachmentsProps) {
  const deleteAttachment = useDeleteTodoAttachment();
  const getPresignedUrl = useGetTodoAttachmentPresignedUrl();

  const handleDownload = async (
    attachment: TGetTodoByIdResponse["attachments"][number],
  ) => {
    try {
      const result = await getPresignedUrl.mutateAsync({
        todoId,
        attachmentId: attachment.id,
      });

      // Open the presigned URL in a new tab to trigger download
      window.open(result.url, "_blank");
    } catch (error) {
      console.error("Failed to download attachment:", error);
    }
  };

  const handleDelete = async (attachmentId: string, attachmentName: string) => {
    if (!confirm(`Are you sure you want to delete "${attachmentName}"?`)) {
      return;
    }

    try {
      await deleteAttachment.mutateAsync({
        todoId,
        attachmentId,
      });
      toast.success("Attachment deleted successfully");
    } catch (error) {
      console.error("Failed to delete attachment:", error);
    }
  };

  if (attachments.length === 0) {
    return null;
  }

  return (
    <div className="space-y-2">
      <h4 className="text-sm font-medium">
        Current Attachments ({attachments.length})
      </h4>
      <div className="space-y-2 max-h-48 overflow-y-auto">
        {attachments.map((attachment) => (
          <div
            key={attachment.id}
            className="flex items-center justify-between p-3 bg-muted/50 rounded-lg hover:bg-muted transition-colors"
          >
            <div className="flex items-center gap-3 min-w-0 flex-1">
              <FileText className="h-5 w-5 text-muted-foreground flex-shrink-0" />
              <div className="min-w-0 flex-1">
                <p
                  className="text-sm font-medium truncate"
                  title={attachment.name}
                >
                  {attachment.name}
                </p>
                <p className="text-xs text-muted-foreground">
                  {attachment.fileSize
                    ? formatFileSize(attachment.fileSize)
                    : "Unknown size"}
                  {attachment.mimeType &&
                    ` • ${attachment.mimeType.split("/")[1].toUpperCase()}`}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => handleDownload(attachment)}
                disabled={disabled || getPresignedUrl.isPending}
                title="Download attachment"
              >
                <Download className="h-4 w-4" />
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => handleDelete(attachment.id, attachment.name)}
                disabled={disabled || deleteAttachment.isPending}
                className="text-destructive hover:text-destructive"
                title="Delete attachment"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
```

اقرأ التنزيل: `getPresignedUrl.mutateAsync(...)` تطلب الرابط من الخادم، ثم `window.open(result.url, "_blank")` تفتحه في تبويب جديد.

هذا هو معنى الرابط الموقّع في الطرف الآخر من المشروع: المتصفّح لا يطلب الملف من خادمنا أبدًا، بل من التخزين مباشرةً بالرابط الموقّع. ولو كان التنزيل يمرّ عبر الخادم، لكان كل تنزيل يستهلك ذاكرة وعرض نطاق عندنا.

ولاحظ `useDeleteTodoAttachment` و`useGetTodoAttachmentPresignedUrl`: كل عملية نقطة من العقد، مغلّفة في خطّاف واحد. المكوّن لا يعرف عناوين ولا رؤوسًا.

## What is tested in practice (ما يُختبر عمليًا)

المهمة تُنشأ من النموذج بمرفق، ثم يُنزّل المرفق ويُفتح، ثم يُحرَّر التعليق ويُحذف، ثم يُجرَّب البحث والترشيح بالحالة والأولوية. كل ذلك عبر الواجهة، وكل ذلك يعمل على الخادم نفسه الذي اختبرناه في Scalar.

## References (المراجع)

- [فيديو الفصل: استعراض الميزات في الواجهة](https://www.youtube.com/watch?v=wdoIff5GjFc&t=111s)
- [مستودع الدورة على GitHub](https://github.com/sriniously/tasker/tree/main)
- [توثيق Go الرسمي](https://go.dev/doc/)

---

> هذا الدرس شرحٌ عربيٌّ مُعَدّ عن فصل «Frontend feature demonstration» من دورة إدارة المهام بلغة Go؛ والشيفرة فيه من مستودع الدورة، والترجمة غير رسمية وحقوق العمل الأصلي محفوظة لصاحبه ولقناته.
