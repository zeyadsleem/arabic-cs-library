---
title: "ORMs vs raw SQL (ORM أم SQL مباشر)"
lang: ar
source: "https://www.youtube.com/watch?v=wqL6h5n0tq0&t=3108s"
---

## A daily argument (جدل يومي)

هل تستخدم ORM أم لا؟ وأي ORM أفضل؟ الأسئلة تتكرّر كل يوم على Reddit وHacker News، ولها أسبابها. والرأي في هذا الدرس واضح من البداية: جرّب بنفسك. الأمر subjective في جزء كبير منه، ولا يصح أن تأخذ كلام أحد كقاعدة.

لكن هناك ملاحظة موضوعية يمكن الدفاع عنها: Go هو النظام البيئي الوحيد للباك-إند الذي تزيد فيه الـ ORM الأمور تعقيدًا وتقلّل القراءة، مقارنة بـ SQL مباشر. وهذا ليس حكمًا مسبقًا؛ صاحبه بدأ بـ GORM وXORM، وجرّب Jet وBun وEnt وSquirrel وsqlc، ثم وصل إلى هذا الاستنتاج.

## Why the ORM is tiring in Go (لماذا ORM في Go متعب)

انظر إلى نموذج في GORM:

```go
type User struct {
	ID        string `gorm:"primaryKey;type:varchar(36);not null"`
	Email     string `gorm:"type:varchar(255);not null;uniqueIndex"`
	Bio       string `gorm:"type:text"`
	CreatedAt time.Time
}
```

كل قيود قاعدة البيانات مكتوبة داخل وسوم على البنية. بعض الناس يحب هذا: ترى المفتاح الأساسي والقيود من نظرة واحدة. وآخرون، ومنهم صاحب الفيديو، لا يحبون تعريف قيود قاعدة البيانات داخل شيفرة Go. لكن المشكلة الأكبر أن هذه الوسوم لغة جديدة تتعلمها، وأن كل من يعمل معك في الفريق عليه تعلّمها أيضًا.

ثم تأتي الاستعلامات:

```go
tx := db.Begin()
if err := tx.Create(&user).Error; err != nil {
	tx.Rollback()
	return err
}
if err := tx.Model(&user).Association("Accounts").Append(account); err != nil {
	tx.Rollback()
	return err
}
return tx.Commit().Error
```

هذا يعمل، لكنه يحتاج منك أن تعرف دلالات `Association` و`Model` و`Begin` في هذا الـ ORM تحديدًا، وأن تتذكّر `Rollback` في كل مسار خطأ. وهذه المعرفة لا تنتقل معك إلى مشروع آخر بلغة أخرى.

## The difference from TypeScript and Python (الفرق عن TypeScript وPython)

في هذين النظامين، الـ ORM جيد فعلًا: نظام أنواع قوي، وتكامل مع المحرّر، وسنوات من التجربة المجتمعية، فتشعر أن الكتابة طبيعية. أما في Go فما يجعل الـ ORM مريحًا في بيئات أخرى غير موجود: ما يحدث تحت الغلاف يعتمد على الانعكاس، والأنواع لا تحمل أسماء الحقول كما في TypeScript، فيبقى الإحساس بالثقل.

## The shape he prefers (الشكل الذي يفضّله)

الترحيلات مكتوبة بـ SQL عادي، والبنى في Go للتحويل فقط:

```sql
CREATE TABLE users (
	id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
	email       TEXT NOT NULL UNIQUE,
	created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);
```

والاستعلامات تُكتب كـ SQL، وتُنفَّذ بمشغّل مثل pgx:

```go
const getUserQuery = `
SELECT u.id, u.email, a.provider, p.display_name
FROM users u
LEFT JOIN user_accounts a ON a.user_id = u.id
LEFT JOIN user_profiles p ON p.user_id = u.id
WHERE u.id = $1`

func (r *UserRepo) GetByID(ctx context.Context, id string) (*User, error) {
	var u User
	err := r.db.QueryRow(ctx, getUserQuery, id).
		Scan(&u.ID, &u.Email, &u.Provider, &u.DisplayName)
	if err != nil {
		return nil, fmt.Errorf("get user %s: %w", id, err)
	}
	return &u, nil
}
```

من يعرف SQL يقرأ هذا فورًا. لا تسميات جديدة، ولا وسوم، ولا شيء مخفي. والبنية هنا لا تحمل أي قيود قاعدة بيانات؛ هي فقط شكل النتيجة.

## The old argument no longer holds (الحجة القديمة لم تعد قائمة)

كانت الحجة أن كتابة SQL المباشر تستغرق وقتًا في الطباعة. في زمن المساعدين البرمجيين هذا لم يبقَ منه شيء: كتابة استعلام SQL جيد وسريع وخالٍ من الأخطاء بمساعدة نموذج لغوي أسهل من تعلّم واجهة ORM. والأهم أن معرفة SQL تنتقل معك إلى أي مشروع وأي لغة، أما معرفة ORM فتبقى في إطاره.

## The practical decision (القرار العملي)

سنستخدم في هذا الكورس PostgreSQL مع pgx وSQL مباشر، وترحيلات مكتوبة يدويًا. وليس في ذلك دعوة إلى إلغاء الـ ORM من العالم. من يجد نفسه أسرع معه، أو يعمل في فريق يفضّله، فليستخدمه. الشرط أن يكون القرار تجربة لا شعارًا.

![لقطة من الفيديو: ORM مقابل SQL مباشر](/images/go-production/orms-vs-sql.webp)

## References (المراجع)

- الفيديو: [Why Learning Go Feels Slow?](https://www.youtube.com/watch?v=wqL6h5n0tq0&t=1731s) — قسم «ORM vs raw SQL»
- [GORM](https://gorm.io/docs/) و[jackc/pgx](https://github.com/jackc/pgx)
- [Go: Accessing relational databases](https://go.dev/doc/database/sql) و[Managing transactions](https://go.dev/doc/database/transaction)
- [sqlc](https://sqlc.dev/) — بديل يولّد شيفرة Go من SQL
