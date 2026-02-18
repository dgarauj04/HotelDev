import { useState, useEffect } from "react";
import { Star } from "lucide-react";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { toast } from "sonner";
import { getReviewsByItemId, addReview } from "../utils/localStorageUtils";

export default function ReviewSection({ itemId, itemType }) {
  const [reviews, setReviews] = useState([]);
  const [userName, setUserName] = useLocalStorage("hoteldev_user_name", "");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [hoveredRating, setHoveredRating] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    loadReviews();
  }, [itemId]);

  const loadReviews = () => {
    const itemReviews = getReviewsByItemId(itemId);
    setReviews(itemReviews);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!userName.trim()) {
      toast.error("Por favor, insira seu nome");
      return;
    }

    if (!comment.trim()) {
      toast.error("Por favor, escreva um comentário");
      return;
    }

    setIsSubmitting(true);

    try {
      const newReview = {
        item_id: itemId,
        item_type: itemType,
        user_name: userName.trim(),
        rating: rating,
        comment: comment.trim(),
      };

      addReview(newReview);
      
      toast.success("Avaliação enviada com sucesso!");
      setComment("");
      setRating(5);
      loadReviews();
    } catch (error) {
      console.error("Erro ao enviar avaliação:", error);
      toast.error("Erro ao enviar avaliação. Tente novamente.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const averageRating = reviews.length > 0
    ? (reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length).toFixed(1)
    : 0;

  return (
    <div className="space-y-8" data-testid="review-section">
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-serif font-medium">Avaliações</h2>
          {reviews.length > 0 && (
            <div className="flex items-center gap-2" data-testid="average-rating">
              <Star size={20} className="text-accent-gold fill-accent-gold" />
              <span className="text-xl font-medium">{averageRating}</span>
              <span className="text-sm text-muted-foreground">
                ({reviews.length} {reviews.length === 1 ? "avaliação" : "avaliações"})
              </span>
            </div>
          )}
        </div>

        <form onSubmit={handleSubmit} className="bg-white p-6 border  mb-8" data-testid="review-form">
          <h3 className="text-lg font-serif font-medium mb-4">Deixe sua avaliação</h3>
          
          <div className="space-y-4">
            <div>
              <label className="text-xs uppercase tracking-widest text-muted-foreground mb-2 block">
                Seu Nome
              </label>
              <Input
                type="text"
                placeholder="Digite seu nome"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                data-testid="review-name-input"
                required
              />
            </div>

            <div>
              <label className="text-xs uppercase tracking-widest text-muted-foreground mb-2 block">
                Classificação
              </label>
              <div className="flex gap-2" data-testid="rating-stars">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    onMouseEnter={() => setHoveredRating(star)}
                    onMouseLeave={() => setHoveredRating(0)}
                    data-testid={`star-${star}`}
                    className="transition-transform duration-200 hover:scale-110"
                  >
                    <Star
                      size={28}
                      className={
                        star <= (hoveredRating || rating)
                          ? "text-accent-gold fill-accent-gold"
                          : "text-muted-foreground"
                      }
                    />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-xs uppercase tracking-widest text-muted-foreground mb-2 block">
                Comentário
              </label>
              <Textarea
                placeholder="Compartilhe sua experiência..."
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                data-testid="review-comment-input"
                rows={4}
                required
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              data-testid="submit-review-button"
              className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? "Enviando..." : "Enviar Avaliação"}
            </button>
          </div>
        </form>

        <div className="space-y-4">
          {reviews.length === 0 ? (
            <p className="text-center text-muted-foreground py-8" data-testid="no-reviews">
              Ainda não há avaliações. Seja o primeiro a avaliar!
            </p>
          ) : (
            reviews.map((review, index) => (
              <div
                key={review.id}
                data-testid={`review-item-${index}`}
                className="bg-white p-6 border "
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="font-medium">{review.user_name}</p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(review.created_at).toLocaleDateString("pt-BR", {
                        day: "2-digit",
                        month: "long",
                        year: "numeric",
                      })}
                    </p>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star size={16} className="text-accent-gold fill-accent-gold" />
                    <span className="font-medium">{review.rating}</span>
                  </div>
                </div>
                <p className="text-muted-foreground font-light leading-relaxed">
                  {review.comment}
                </p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
